<script lang="ts">
	import type { DataDownloadOption, ImageDownloadOption } from '@ldn-viz/ui';
	import VirtualScroll from 'svelte-virtual-scroll-list';
	import { TableState } from '../core/lib/tableState.svelte';
	import type { TableSpec } from '../core/lib/types';
	import TableContainer from './TableContainer.svelte';
	import GroupRowsMenu from './menus/GroupRowsMenu.svelte';
	import SortGroupsMenu from './menus/SortGroupsMenu.svelte';
	import ToggleColumnsMenu from './menus/ToggleColumnsMenu.svelte';
	import NumRowsControls from './paginationControls/NumRowsControls.svelte';
	import PaginationControls from './paginationControls/PaginationControls.svelte';
	import RowRenderer from './rows/RowRenderer.svelte';

	import TableHeader from './TableHeader.svelte';

	interface Props {
		/**
		 * The data to be displayed in the table. An array of objects: one object per row, and one field per column.
		 */
		data: any[];
		/**
		 * Specification for how the table should be displayed.
		 */
		tableSpec: any;
		/**
		 * Title to be displayed above the table (optional).
		 */
		title?: string;
		/**
		 * Subtitle to be displayed above the table, below the main title (optional).
		 */
		subTitle?: string;
		/**
		 * Accessible name for the table. Defaults to `title`, without any HTML tags.
		 */
		ariaLabel?: string;
		/**
		 * The heading level of the title, passed to `TableContainer`. It changes the element, not the styling;
		 * leave it unset for a title that isn't a heading.
		 */
		headingLevel?: 2 | 3 | 4 | 5 | 6;
		/**
		 * What appears in the footer:
		 *
		 * * `byline` (string) - statement of who created the visualization
		 * * `source` (string) - statement of where the data came from
		 * * `note` (string) - any additional footnotes
		 */
		source?: string;
		byline?: string;
		note?: string;
		/**
		 * The data formats offered by the download button in the footer.
		 *
		 * Defaults to `true`, which offers 'CSV' and 'JSON'. An array of formats offers only those formats.
		 * `false` offers no data formats. When neither data nor image formats are offered, the button is hidden.
		 */
		dataDownload?: DataDownloadOption;
		/**
		 * The image formats offered by the download button in the footer.
		 *
		 * Defaults to `['PNG']`. `true` offers 'PNG' and 'SVG'. An array of formats offers only those formats.
		 * `false` offers no image formats. When neither data nor image formats are offered, the button is hidden.
		 */
		imageDownload?: ImageDownloadOption;
		/**
		 * The file name to be used for the downloaded data or image file.
		 */
		filename?: string;
		/**
		 * Height of the table (pixels).
		 */
		height?: number;
		/**
		 * Exposes the internal table object, so that it can be programmatically manipulated.
		 */
		// tableObj?: TableState | undefined;
		/**
		 * If `true`, then rows of the table will alternate in color, making it easier to see which cells are on the same row.
		 */
		zebraStripe?: boolean;
		/**
		 * If true, then the rows of the table will be split across multiple pages. Cannot be used at the same time as `virtualise`.
		 */
		paginate?: boolean;
		/**
		 * If true, then the rows of the table will be virtualised. Cannot be used at the same time as `paginate`.
		 */
		virtualise?: boolean;
		/**
		 * The number of table rows to include on each page.
		 */
		pageSize?: number;
		/**
		 * If `true`, then user can control the number of rows per page.
		 */
		allowPageSizeChanges?: boolean;
		/**
		 * The current page (1-indexed).
		 */
		page?: number;
		/**
		 * If `true`, then display controls allowing user to group rows (and order groups).
		 */
		allowRowGrouping?: boolean;
		/**
		 * If `true`, then display controls allowing user to select which columns are displayed.
		 */
		allowColumnHiding?: boolean;
		/**
		 * If `true`, then allow user to sort rows by interacting with column headings.
		 */
		allowSorting?: boolean;
		/**
		 * An optional object defining a mapping from the names of attributes in the `data` prop to the names of columns in the downloaded file.
		 */
		columnMapping?: undefined | { [oldName: string]: string };
		/**
		 * An (optional) fixed width in pixels. If not set, the table will expand to fill the width of its parent container.
		 */
		fixedTableWidth?: number | undefined;
		beforeTable?: import('svelte').Snippet;
		/**
		 * Content to be inserted after the table, below the page-number buttons.
		 */
		afterTable?: import('svelte').Snippet;
	}

	let {
		data,
		tableSpec,
		title = '',
		subTitle = '',
		ariaLabel = undefined,
		headingLevel = undefined,
		source = '',
		byline = '',
		note = '',
		dataDownload = true,
		imageDownload = ['PNG'],
		filename = '',
		height = 1000,
		// tableObj = $bindable(undefined),
		zebraStripe = false,
		paginate = false,
		virtualise = false,
		pageSize = $bindable(10),
		allowPageSizeChanges = false,
		page = $bindable(1),
		allowRowGrouping = false,
		allowColumnHiding = false,
		allowSorting = false,
		columnMapping = undefined,
		fixedTableWidth = undefined,
		beforeTable,
		afterTable
	}: Props = $props();

	// The title can hold HTML, so take its text for the name
	let tableName = $derived(ariaLabel ?? title.replace(/<[^>]*>/g, '').trim());

	const createTable = (data: any[], tableSpec: TableSpec) => {
		const to = new TableState(tableSpec);

		to.rawData = data;
		to.columnSpec = tableSpec.columns;
		to.rowOrderSpec = [
			{
				field: 'a',
				direction: 'ascending'
			}
		];

		if (fixedTableWidth) {
			to.tableWidth = fixedTableWidth;
		}

		return to;
	};

	// when data is updated, update the table object rather than creating a new one
	// svelte-ignore state_referenced_locally
	const tableObj = createTable(data, tableSpec);
	$effect(() => {
		if (tableObj && data) {
			tableObj.rawData = data;
		}
	});

	let visualRows: any[] = $derived.by(() => {
		const vr = [];

		for (let group of tableObj!.groups) {
			if (group.parentGroup && !group.parentGroup.isExpanded) {
				continue;
			}

			if (group.name !== 'Default') {
				vr.push({ type: 'GroupRowCombined', group, uniqueKey: vr.length });
			}

			if (group.isExpanded && (!group.childGroups || group.childGroups.length === 0)) {
				for (let row of tableObj!.fetchGroupContents(group)) {
					vr.push({ type: 'DataRow', row, uniqueKey: vr.length });
				}
			}
		}

		return vr;
	});

	let tableWidth: number | undefined = $state();

	// Update table width when container width changes
	$effect(() => {
		if (tableObj && tableWidth && !fixedTableWidth) {
			tableObj.tableWidth = tableWidth;
		}
	});

	const beforeTable_render = $derived(beforeTable);
</script>

{#if tableObj && tableObj.extents}
	<div style:width={fixedTableWidth ? fixedTableWidth + 'px' : '100%'}>
		<div class="ml-4 flex w-[430px] gap-2">
			{#if allowRowGrouping}
				<GroupRowsMenu table={tableObj} />
				<SortGroupsMenu table={tableObj} />
			{/if}

			{#if allowColumnHiding}
				<ToggleColumnsMenu table={tableObj} />
			{/if}
		</div>

		<TableContainer
			{data}
			{title}
			{headingLevel}
			subtitle={subTitle}
			{source}
			{byline}
			{note}
			{dataDownload}
			{imageDownload}
			{filename}
			{columnMapping}
		>
			{#snippet beforeTable()}
				{#if beforeTable}
					<!-- Content to be inserted below the title and subtitle, but above the table itself. -->
					{@render beforeTable_render?.()}
				{/if}
			{/snippet}

			{#snippet table()}
				<div
					class="table-body w-full table-auto text-color-text"
					bind:clientWidth={tableWidth}
					role="table"
					aria-label={tableName || undefined}
				>
					{#if tableSpec.showTableHeader !== false}
						<TableHeader {tableSpec} table={tableObj} {data} {allowSorting} {tableWidth} />
					{/if}

					{#if paginate}
						<div style:width={tableWidth} class:striped={zebraStripe} role="rowgroup">
							{#each visualRows as visualRow, i (visualRow)}
								{#if i >= (page - 1) * pageSize && i <= page * pageSize - 1}
									<RowRenderer spec={visualRow} table={tableObj} />
								{/if}
							{/each}
						</div>
					{:else if virtualise}
						<div
							style:height={`${height - 100}px`}
							style:width={tableWidth}
							class:stripedVirtual={zebraStripe}
							role="rowgroup"
						>
							<VirtualScroll data={visualRows} key="uniqueKey">
								{#snippet children({ data }: any)}
									<RowRenderer spec={data} table={tableObj} />
								{/snippet}
							</VirtualScroll>
						</div>
					{:else}
						<div style:width={tableWidth} class:striped={zebraStripe} role="rowgroup">
							{#each visualRows as visualRow (visualRow)}
								<RowRenderer spec={visualRow} table={tableObj} />
							{/each}
						</div>
					{/if}
				</div>
			{/snippet}

			{#snippet paginationControls()}
				<div>
					{#if paginate}
						<PaginationControls {pageSize} numRows={data.length} bind:page />
					{/if}
				</div>

				{@render afterTable?.()}
			{/snippet}

			{#snippet numRowsControlSlot()}
				<div>
					{#if paginate && allowPageSizeChanges}
						<NumRowsControls bind:pageSize bind:page />
					{/if}
				</div>
			{/snippet}
		</TableContainer>
	</div>
{/if}

<style lang="postcss">
	:global(.striped > div:nth-child(odd)) {
		@apply bg-color-surface-muted;
	}

	:global(.stripedVirtual > div:first-child > div:first-child > div:nth-child(odd)) {
		@apply bg-color-surface-muted;
	}
</style>
