# UI components

## Button
- Import: `components/ui/button/Button`
- Variants: `primary` (default), `secondary`, `outline`, `ghost`, `danger`, `link`; sizes `sm` / `md` / `lg` / `icon`
- Usage: `<Button variant="outline" size="lg" onClick={handleReset}>Reset</Button>`

## Input
- Import: `components/ui/input/Input`
- Styled native input; accepts all input props including `ref`
- Usage: `<Input placeholder="Item name" dir="auto" />`

## TextField
- Import: `components/ui/form/TextField`
- react-hook-form field (requires `FormProvider`); props: `name`, optional `label`, `wrapperClassName`, plus input props
- Usage: `<TextField name="name" placeholder="Item name" dir="auto" />`

## SegmentedField
- Import: `components/ui/form/SegmentedField`
- react-hook-form segmented control (requires `FormProvider`); props: `name`, `options: {label, value}[]`, optional `label`, `className`
- Usage: `<SegmentedField name="unit" options={[{ label: "pcs", value: "COUNT" }, { label: "kg", value: "KG" }]} />`
