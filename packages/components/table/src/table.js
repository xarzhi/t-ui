export const TableProps = {
	columns: {
		type: Array,
		default: () => [],
	},
	dataSource: {
		type: Array,
		default: () => [],
	},
	stripe: {
		type: Boolean,
		default: false,
	},
	bordered: {
		type: Boolean,
		default: false,
	},
	height: {
		type: Number,
	},
}
