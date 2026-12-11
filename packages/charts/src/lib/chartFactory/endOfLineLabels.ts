import { Plot } from '../observablePlotFragments/plot';
import type { ChartDataRow, EndOfLineLabelOptions } from './chartOptions';

/**
 * Font size, in pixels, assumed for labels when the text mark does not set a
 * numeric `fontSize`. It matches the default chart caption size.
 */
const LABEL_FONT_SIZE = 14;

/**
 * Minimum vertical gap, in pixels, between the edges of neighbouring auto-dodged labels.
 */
const LABEL_PADDING = 2;

/**
 * Moves the labels in index `I` apart so neighbouring labels do not overlap, while
 * keeping each one as close as possible to its original position, and within the
 * plot area. `Y` holds each label's vertical centre in pixels; `H` holds its height.
 *
 * Neighbouring labels in the sorted order must have centres at least
 * `(H[a] + H[b]) / 2 + padding` apart. Overlapping labels are merged into clusters;
 * each cluster is laid out as a tightly packed stack that is as close as possible,
 * in the least-squares sense, to its members' original positions.
 */
const separateLabels = (
	I: number[],
	Y: Float64Array,
	H: Float64Array,
	padding: number,
	top: number,
	bottom: number
) => {
	const sorted = I.filter((i) => Number.isFinite(Y[i])).sort((a, b) => Y[a] - Y[b]);
	if (sorted.length < 2) return;

	// gap[k]: minimum distance between the centres of sorted[k - 1] and sorted[k].
	// offset[k]: where sorted[k] sits in a tight stack, relative to sorted[0].
	const gap = sorted.map((i, k) => (k === 0 ? 0 : (H[sorted[k - 1]] + H[i]) / 2 + padding));
	const offset: number[] = [];
	gap.forEach((g, k) => offset.push(k === 0 ? 0 : offset[k - 1] + g));

	// Subtracting each label's stack offset turns the problem into finding the closest
	// non-decreasing sequence (pool adjacent violators). Each cluster is a run of
	// `sorted` starting at `start` with `n` members, and its shared shifted position
	// is `sum / n`.
	const clusters: { start: number; n: number; sum: number }[] = [];
	const mean = (c: { n: number; sum: number }) => c.sum / c.n;

	sorted.forEach((i, k) => {
		let cluster = { start: k, n: 1, sum: Y[i] - offset[k] };
		let previous = clusters[clusters.length - 1];
		while (previous && mean(previous) > mean(cluster)) {
			cluster = {
				start: previous.start,
				n: previous.n + cluster.n,
				sum: previous.sum + cluster.sum
			};
			clusters.pop();
			previous = clusters[clusters.length - 1];
		}
		clusters.push(cluster);
	});

	for (const c of clusters) {
		for (let k = c.start; k < c.start + c.n; k++) {
			Y[sorted[k]] = mean(c) + offset[k];
		}
	}

	// Keep labels inside the plot area, preserving the gaps between them.
	const first = sorted[0];
	Y[first] = Math.max(Y[first], top + (H[first] + padding) / 2);
	for (let k = 1; k < sorted.length; k++) {
		Y[sorted[k]] = Math.max(Y[sorted[k]], Y[sorted[k - 1]] + gap[k]);
	}
	const last = sorted.length - 1;
	Y[sorted[last]] = Math.min(Y[sorted[last]], bottom - (H[sorted[last]] + padding) / 2);
	for (let k = last - 1; k >= 0; k--) {
		Y[sorted[k]] = Math.min(Y[sorted[k]], Y[sorted[k + 1]] - gap[k + 1]);
	}
};

/**
 * Plot initializer that positions each label at its scaled `y` value, then nudges
 * overlapping labels apart vertically (separately within each facet).
 *
 * Each label's height comes from the number of lines it wraps to, using the text
 * mark's own wrapping (`lineWidth`, `textOverflow`) and `lineHeight`, so labels that
 * wrap onto several lines get more room.
 *
 * Unlike `Plot.dodgeY`, which ignores the `y` channel and lays marks out as a
 * beeswarm from an anchor line, this keeps labels next to the ends of their lines.
 */
const dodgeLabelsY = (options: any, padding = LABEL_PADDING) =>
	Plot.initializer(
		options,
		function (this: any, data, facets, channels: any, scales: any, dimensions) {
			// Plot calls the initializer with `this` set to the text mark.
			const { splitLines, clipLine, lineHeight = 1 } = this;
			const fontSize = typeof this.fontSize === 'number' ? this.fontSize : LABEL_FONT_SIZE;

			const Y = Float64Array.from(channels.y.value as ArrayLike<any>, (v) =>
				channels.y.scale ? scales[channels.y.scale](v) : v
			);
			const T = channels.text?.value as ArrayLike<any> | undefined;
			const H = Float64Array.from({ length: Y.length }, (_, i) => {
				const text = T?.[i] == null ? '' : String(T[i]);
				const lines = splitLines ? splitLines(text).map(clipLine ?? ((l: string) => l)).length : 1;
				return Math.max(lines, 1) * lineHeight * fontSize;
			});

			const top = dimensions.marginTop;
			const bottom = dimensions.height - dimensions.marginBottom;

			for (const I of facets) {
				separateLabels(Array.from(I), Y, H, padding, top, bottom);
			}

			return { data, facets, channels: { y: { value: Y } } };
		}
	);

/**
 * Returns marks that label the end of each line with its series name (`b`).
 *
 * Three rendering modes:
 *   (a) autoDodgeLabels=true — single text mark whose labels are pushed apart
 *       vertically wherever they would overlap.
 *   (b) labelNudges configured — nudged series rendered as separate
 *       marks so each carries its own dx/dy; non-nudged share default.
 *   (c) neither — single default text mark.
 */
export const getEndOfLineLabelMarks = (
	data: ChartDataRow[],
	options: EndOfLineLabelOptions & { faceted?: boolean }
) => {
	if (options.autoDodgeLabels) {
		return [
			Plot.text(
				data,
				dodgeLabelsY(
					Plot.selectLast({
						x: 'xd',
						y: 'y',
						fx: options.faceted ? 'z2' : undefined,
						text: 'b',
						fill: 'b',
						textAnchor: 'start',
						dx: 10,
						lineWidth: options.labelLineWidth
					})
				)
			)
		];
	}

	const nudges = options.labelNudges ?? {};
	const nudgedSeries = Object.keys(nudges);
	const defaultData =
		nudgedSeries.length > 0 ? data.filter((d) => !nudgedSeries.includes(d.b)) : data;

	const defaultMark = Plot.text(
		defaultData,
		Plot.selectLast({
			x: 'xd',
			y: 'y',
			fx: options.faceted ? 'z2' : undefined,
			text: 'b',
			fill: 'b',
			textAnchor: 'start',
			dx: 10,
			lineWidth: options.labelLineWidth
		})
	);

	const nudgedMarks = nudgedSeries.map((name) => {
		const n = nudges[name];
		return Plot.text(
			data.filter((d) => d.b === name),
			Plot.selectLast({
				x: 'xd',
				y: 'y',
				fx: options.faceted ? 'z2' : undefined,
				text: 'b',
				fill: 'b',
				textAnchor: 'start',
				dx: 10 + (n.dx ?? 0),
				dy: n.dy ?? 0,
				lineWidth: options.labelLineWidth
			})
		);
	});

	return [defaultMark, ...nudgedMarks];
};
