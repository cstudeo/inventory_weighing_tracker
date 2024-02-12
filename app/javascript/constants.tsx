import { Product, StartingDate } from "./types";

export const CategoriesColumns = [
    { name: 'Category', selector: (row: { key: string; }) => row.key, sortable: true },
    { name: 'Sum of Weight', selector: (row: { value: Number; }) => row.value, sortable: true }
]

export const ProductColumns = [
    { name: 'Category', selector: (row: Product) => row.category, sortable: true },
    {
        name: 'Date',
        selector: (row: Product) => {
            const date = new Date(row.date);
            const formattedDate = `${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}-${date.getFullYear()}`;
            return formattedDate;
        },
        sortable: true
    },
    { name: 'Product ID', selector: (row: Product) => row.product_id },
    { name: 'Weight', selector: (row: Product) => row.weight, sortable: true },
    { name: 'Unit', selector: (row: Product) => row.unit, sortable: true },
    { name: 'Weight in KG', selector: (row: Product) => row.weight_in_kg, sortable: true },
];

export const StartDateColumns = [
    {
        name: 'Batch Import Date',
        selector: (row: StartingDate) => {
            const date = new Date(row.created_at);
            const formattedDate = `${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}-${date.getFullYear()}`;
            return formattedDate;
        },
        sortable: true
    },
    { name: 'Weighing Process start Date', selector: (row: StartingDate) => row.started_date, sortable: true },
];

