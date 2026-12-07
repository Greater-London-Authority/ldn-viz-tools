<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';

	import { Select } from '@ldn-viz/ui';
	import Table from './Table.svelte';

	const { Story } = defineMeta({
		title: 'Tables/Components/Table',
		component: Table,
		tags: ['autodocs']
	});
</script>

<script lang="ts">
	import type { ColSpec } from '$lib/core/lib/types';
	import { Button, Input, RadioButtonGroup, theme } from '@ldn-viz/ui';

	const data = [
		{ id: 1, first_name: 'Marilyn', last_name: 'Monroe', pet: 'dog' },
		{ id: 2, first_name: 'Abraham', last_name: 'Lincoln', pet: 'dog' },
		{ id: 3, first_name: 'Mother', last_name: 'Teresa', pet: '' },
		{ id: 4, first_name: 'John F.', last_name: 'Kennedy', pet: 'dog' },
		{ id: 5, first_name: 'Martin Luther', last_name: 'King', pet: 'dog' },
		{ id: 6, first_name: 'Nelson', last_name: 'Mandela', pet: 'cat' },
		{ id: 7, first_name: 'Winston', last_name: 'Churchill', pet: 'cat' },
		{ id: 8, first_name: 'George', last_name: 'Soros', pet: 'bird' },
		{ id: 9, first_name: 'Bill', last_name: 'Gates', pet: 'cat' },
		{ id: 10, first_name: 'Muhammad', last_name: 'Ali', pet: 'dog' },
		{ id: 11, first_name: 'Mahatma', last_name: 'Gandhi', pet: 'bird' },
		{ id: 12, first_name: 'Margaret', last_name: 'Thatcher', pet: 'cat' },
		{ id: 13, first_name: 'Christopher', last_name: 'Columbus', pet: 'dog' },
		{ id: 14, first_name: 'Charles', last_name: 'Darwin', pet: 'dog' },
		{ id: 15, first_name: 'Elvis', last_name: 'Presley', pet: 'dog' },
		{ id: 16, first_name: 'Albert', last_name: 'Einstein', pet: 'dog' },
		{ id: 17, first_name: 'Paul', last_name: 'McCartney', pet: 'cat' },
		{ id: 18, first_name: 'Queen', last_name: 'Victoria', pet: 'dog' },
		{ id: 19, first_name: 'Pope', last_name: 'Francis', pet: 'cat' }
	];

	const tableSpec = {
		showColSummaries: false,
		columns: [
			{
				short_label: 'first_name',
				label: 'First Name',

				cell: {
					renderer: 'TextCell'
				}
			},

			{
				short_label: 'last_name',
				label: 'Last Name',
				cell: { renderer: 'TextCell' }
			},

			{
				short_label: 'pet',
				label: 'Pet',
				cell: { renderer: 'TextCell' }
			}
		]
	};

	const tableSpecPartiallySortable = {
		showColSummaries: false,
		columns: [
			{
				short_label: 'first_name',
				label: 'First Name',

				cell: {
					renderer: 'TextCell'
				}
			},

			{
				short_label: 'last_name',
				label: 'Last Name',
				sortable: false,
				cell: { renderer: 'TextCell' }
			},

			{
				short_label: 'pet',
				label: 'Pet',
				sortable: false,
				cell: { renderer: 'TextCell' }
			}
		]
	};

	const tableSpecNoHeader = {
		showTableHeader: false,

		columns: [
			{
				short_label: 'first_name',
				label: 'First Name',

				column: {},

				cell: {
					renderer: 'TextCell'
				}
			},

			{
				short_label: 'last_name',
				label: 'Last Name',
				sortable: false,
				cell: { renderer: 'TextCell' }
			},

			{
				short_label: 'pet',
				label: 'Pet',
				sortable: false,
				cell: { renderer: 'TextCell' }
			}
		]
	};

	const tableSpecCustomHeaderColors = {
		showColSummaries: false,

		showHeaderTopRule: false,
		// showHeaderBottomRule: false,

		colGroups: [
			{
				label: 'Name',
				startCol: 0,
				endCol: 1,
				color: theme.tokenNameToValue('data.categorical.red', theme.currentTheme)
			},
			{
				label: 'Pet',
				startCol: 2,
				endCol: 2,
				color: theme.tokenNameToValue('data.categorical.blue', theme.currentTheme)
			}
		],

		columns: [
			{
				short_label: 'first_name',
				label: 'First Name',

				alignHeader: 'center',

				header: {
					color: theme.tokenNameToValue('data.categorical.red', theme.currentTheme)
				},

				cell: {
					renderer: 'TextCell'
				}
			},

			{
				short_label: 'last_name',
				label: 'Last Name',
				sortable: false,
				alignHeader: 'center',

				header: {
					color: theme.tokenNameToValue('data.categorical.red', theme.currentTheme)
				},

				cell: { renderer: 'TextCell' }
			},

			{
				short_label: 'pet',
				label: 'Pet',
				sortable: false,
				alignHeader: 'center',

				header: {
					color: theme.tokenNameToValue('data.categorical.blue', theme.currentTheme)
				},

				cell: { renderer: 'TextCell' }
			}
		]
	};

	let wideTableSpec: { columns: ColSpec[] } = { columns: [] };
	for (let i = 0; i < 25; i++) {
		wideTableSpec.columns.push({
			short_label: `field_${i}`,
			label: `Field ${i}`,

			cell: {
				renderer: 'TextCell',
				alignText: 'left'
			},

			column: { renderer: 'TextCell', value: '' }
		});
	}

	let wideTableData = [];
	for (let j = 0; j < 100; j++) {
		let row: Record<string, number> = {};
		for (let i = 0; i < 25; i++) {
			row[`field_${i}`] = Math.round(Math.random() * 100) / 100;
		}
		wideTableData.push(row);
	}

	let dataSubset: Record<string, string | number>[] = $state([]);
	const randomlySelectRows = () => {
		const selectedEntries = [];
		const arrayCopy = [...data]; // Create a shallow copy of the input array

		for (let i = 0; i < 10; i++) {
			const randomIndex = Math.floor(Math.random() * arrayCopy.length);
			selectedEntries.push(arrayCopy.splice(randomIndex, 1)[0]);
		}

		dataSubset = selectedEntries;
	};
	randomlySelectRows();

	let dataSubset2: Record<string, string | number>[] = $state([]);
	const randomlySelectRows2 = () => {
		const selectedEntries = [];

		for (let i = 0; i < 5; i++) {
			const randomIndex = Math.floor(Math.random() * data.length);
			selectedEntries.push(data[randomIndex]);
		}

		dataSubset2 = selectedEntries;
	};
	randomlySelectRows2();

	interface Props {
		page?: number;
	}

	let { page = $bindable(1) }: Props = $props();

	let pageInput = {
		get value() {
			return String(page);
		},
		set value(val: string) {
			page = parseInt(val) || 1;
		}
	};

	let selectedPet: undefined | string = $state(undefined);

	let afterTablePageSize = $state(5);
	let afterTablePage = $state(1);

	// Return to the first page when the page size changes, so the current page is never past the last one
	const pageSizeBinding = {
		get value() {
			return String(afterTablePageSize);
		},
		set value(val: string | undefined) {
			afterTablePageSize = Number(val) || 5;
			afterTablePage = 1;
		}
	};
</script>

<Story name="Default">
	{#snippet template(args)}
		<Table {...args} {tableSpec} {data} />
	{/snippet}
</Story>

<Story name="Table updates when data changes">
	{#snippet template()}
		<Button onclick={randomlySelectRows}>Update</Button>
		<Table data={dataSubset} {tableSpec} allowSorting filename="My Table" />
	{/snippet}
</Story>

<Story name="Sortable Rows">
	{#snippet template()}
		<Table {data} {tableSpec} allowSorting />
	{/snippet}
</Story>

<Story name="Sortable - but only on some columns">
	{#snippet template()}
		<Table {data} tableSpec={tableSpecPartiallySortable} allowSorting />
	{/snippet}
</Story>

<Story name="Title">
	{#snippet template()}
		<Table
			{data}
			{tableSpec}
			title="Some famous people, and a guess of their favourite pets"
			subTitle="Note that these are only guesses!"
		/>
	{/snippet}
</Story>

<Story name="Content above table">
	{#snippet template()}
		<Table
			{data}
			{tableSpec}
			title="Some famous people, and a guess of their favourite pets"
			subTitle="Note that these are only guesses!"
		>
			{#snippet beforeTable()}
				<div>This will appear before the table.</div>
			{/snippet}
		</Table>
	{/snippet}
</Story>

<Story name="Zebra Striping">
	{#snippet template()}
		<Table {data} {tableSpec} zebraStripe />
	{/snippet}
</Story>

<Story name="No Export buttons">
	{#snippet template()}
		<Table {data} {tableSpec} />
	{/snippet}
</Story>

<Story name="Export buttons - relabel columns">
	{#snippet template()}
		<Table
			{data}
			{tableSpec}
			dataDownload
			imageDownload
			columnMapping={{ first_name: 'First Name', last_name: 'Last Name', pet: 'Pet' }}
		/>
	{/snippet}
</Story>

<Story name="Row Grouping">
	{#snippet template()}
		<Table {data} {tableSpec} allowRowGrouping />
	{/snippet}
</Story>

<Story name="Row grouping - with data updates">
	{#snippet template()}
		<Button onclick={randomlySelectRows2}>Update</Button>
		<Table data={dataSubset2} {tableSpec} allowRowGrouping />
	{/snippet}
</Story>

<Story name="User selection of columns to show">
	{#snippet template()}
		<Table {data} {tableSpec} allowColumnHiding />
	{/snippet}
</Story>

<Story name="Paginated">
	{#snippet template()}
		<Table {data} {tableSpec} paginate pageSize={5} />
	{/snippet}
</Story>

<Story name="Paginated - page size control">
	{#snippet template()}
		<Table {data} {tableSpec} paginate allowPageSizeChanges />
	{/snippet}
</Story>

<!-- The `afterTable` snippet appears below the page-number buttons. Here it holds radio buttons that set the number of rows per page. -->
<Story name="Content after table">
	{#snippet template()}
		<Table
			{data}
			{tableSpec}
			paginate
			pageSize={afterTablePageSize}
			bind:page={afterTablePage}
		>
			{#snippet afterTable()}
				<RadioButtonGroup
					label="Rows per page"
					name="rows-per-page"
					orientation="horizontal"
					allowClear={false}
					options={[
						{ id: '5', label: '5' },
						{ id: '10', label: '10' }
					]}
					bind:selectedId={pageSizeBinding.value}
				/>
			{/snippet}
		</Table>
	{/snippet}
</Story>

<Story name="Paginated - page externally controlled">
	{#snippet template()}
		<div class="flex max-w-2xl flex-col gap-4">
			<div class="border border-color-border-muted p-2">
				<span class="label-lg">Separate control</span>
				<Input bind:value={pageInput.value} type="text" label="Set page here"></Input>
			</div>

			<div class="border border-color-border-muted p-2">
				<span class="label-lg">Table component</span>

				<Table {data} {tableSpec} paginate pageSize={5} bind:page />
			</div>
		</div>
	{/snippet}
</Story>

<!-- Example of a table that is wider than its parent and needs to be scrolled -->
<Story name="Wide table with fixed width">
	{#snippet template()}
		<Table
			data={wideTableData}
			tableSpec={wideTableSpec}
			paginate
			pageSize={5}
			fixedTableWidth={1200}
			bind:page
		/>
	{/snippet}
</Story>

<Story name="Externally implemented filtering">
	{#snippet template()}
		<Select
			label="Show only people whose favourite pet is"
			bind:value={selectedPet}
			options={[
				{ value: 'dog', label: 'Dog' },
				{ value: 'cat', label: 'Cat' },
				{ value: 'bird', label: 'Bird' }
			]}
		/>

		<Table
			data={data.filter((d) => !selectedPet || d.pet === selectedPet)}
			{tableSpec}
			allowSorting
			filename="My Table"
		/>
	{/snippet}
</Story>

<!-- If required, the table header can be removed entirely-->
<Story name="No header">
	{#snippet template()}
		<Table {data} tableSpec={tableSpecNoHeader} fixedTableWidth={1200} bind:page />
	{/snippet}
</Story>

<Story name="Coloured headers">
	{#snippet template()}
		<Table {data} tableSpec={tableSpecCustomHeaderColors} fixedTableWidth={500} bind:page />
	{/snippet}
</Story>

<!-- With no data, the table falls back to its empty state (the `tableObj.extents` guard) -->
<Story name="Empty data">
	{#snippet template()}
		<Table data={[]} {tableSpec} />
	{/snippet}
</Story>

<!-- The `source`, `byline`, and `note` props are forwarded to the footer -->
<Story name="Footer metadata">
	{#snippet template()}
		<Table
			{data}
			{tableSpec}
			source="Source: made-up data"
			byline="Compiled by the GLA"
			note="These are only guesses!"
		/>
	{/snippet}
</Story>

<!-- Sorting, row grouping, and column hiding controls all enabled at once -->
<Story name="All controls enabled">
	{#snippet template()}
		<Table {data} {tableSpec} allowSorting allowRowGrouping allowColumnHiding />
	{/snippet}
</Story>

<!-- Restrict data downloads to CSV only, and hide the image download button entirely -->
<Story name="Restricted download formats">
	{#snippet template()}
		<Table {data} {tableSpec} dataDownload={['CSV']} imageDownload={false} />
	{/snippet}
</Story>
