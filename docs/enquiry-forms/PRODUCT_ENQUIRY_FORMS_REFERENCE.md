# MAS Product Enquiry Forms — Claude Code Reference

This reference normalizes the uploaded legacy product enquiry PDFs into website-ready field definitions. It is intended as **implementation guidance**, not as a pixel-for-pixel recreation of the old forms.

## Global implementation rules

- Use MAS Group branding and the existing website design system. Do **not** reproduce the Esmech logo, address, fax number, or source-form footer.
- Add an **“Enquire for this line”** CTA on the matching product page.
- Prefer a multi-step or accordion form: **Technical Requirements → Production → Specific Requirements → Contact & Project**.
- Keep source terminology and option wording unless an anomaly is explicitly flagged below.
- Do not invent missing engineering units. If a source field has no usable unit, leave the unit blank until MAS confirms it.
- Estimated Product Mix should start with 5 rows and allow adding/removing rows.
- Recipient for submitted enquiries: **rajat.khanna@masgroup.in**.
- Submission must be server-side; do not expose mail/API secrets in browser code.


---

## Cold Rolling Mills / Skin Pass Mills

**Website route/slug:** `cold-rolling-mills`  
**Source PDF:** `Product-Enquiry-Form-CRM_SPM-Line(20260913-063908).pdf`


### Material to be processed

- **Type of Material** — `checkbox` — options: `Low Carbon Steel`; `Medium Carbon Steel`; `High Carbon Steel`; `Stainless Steel`; `Other` — include free-text Other field


### Input material data

- **Material Width - Minimum** — `number`
- **Material Width - Maximum** — `number`
- **Material Thickness - Minimum** — `number`
- **Material Thickness - Maximum** — `number`


### Output material data

- **Material Thickness - Minimum** — `number`
- **Material Thickness - Maximum** — `number`
- **Coil Weight - Maximum** — `number`
- **UTS - Maximum** — `number`
- **Yield Strength - Minimum** — `number`
- **Yield Strength - Maximum** — `number`


### Production requirements and working hours

- **Annual Production Required** — `number`
- **Working hours per year** — `number`
- **In case of Skin Pass Mill: Elongation Required** — `number` — unit: `%`
- **Estimated Product Mix** — `table` — columns: `Input Material Width (mm)`, `Input Material Thickness`, `Output Material Thickness`, `Coil Weight`, `Annual Production`


### Specific requirements

- **Electrical Supplier Preference, if any** — `text`
- **Hydraulics Supplier Preference, if any** — `text`
- **Automatic Flatness Control Level** — `radio` — options: `Required`; `Not Required`
- **Electrical Voltage** — `number` — unit: `Volts`
- **Electrical Frequency** — `number` — unit: `Hz`


### Special requirements / comments

- **Special requirements / comments** — `textarea`


### Contact details

- **Name of Company** — `text`
- **Contact Person Name** — `text`
- **Address** — `textarea`
- **Country** — `text`
- **Office Phone** — `tel`
- **Mobile Phone** — `tel`
- **Email ID** — `email`


### Project details

- **Location for Installation of Line** — `text`
- **Required Installation Month** — `text`
- **Required Installation Year** — `number`
- **Nearest sea port (if project not in India)** — `text`


---

## Pickling Line

**Website route/slug:** `push-pull-pickling-lines`  
**Source PDF:** `Product-Enquiry-Form-Pickling-Line(20260913-063908).pdf`


### Material to be processed

- **Type of Material** — `checkbox` — options: `Low Carbon Steel`; `Medium Carbon Steel`; `High Carbon Steel`; `Stainless Steel`; `Others` — include free-text Other field
- **Material Width - Minimum** — `number`
- **Material Width - Maximum** — `number`
- **Material Thickness - Minimum** — `number`
- **Material Thickness - Maximum** — `number`
- **Coil Weight - Maximum** — `number`
- **UTS - Maximum** — `number`
- **Yield Strength - Minimum** — `number`
- **Yield Strength - Maximum** — `number`


### Production requirements and working hours

- **Annual Production Required** — `number`
- **Working hours per year** — `number`
- **Estimated Product Mix** — `table` — columns: `Material Width`, `Material Thickness`, `Coil Weight`, `Annual Production`


### Specific requirements

- **Electrical Supplier Preference, if any** — `text`
- **Hydraulics Supplier Preference, if any** — `text`
- **Electrical Automation Level** — `radio` — options: `Low`; `Moderate`; `High`; `Very High`
- **Electrical Voltage** — `number` — unit: `Volts`
- **Electrical Frequency** — `number` — unit: `Hz`
- **Inline Edge Trimming?** — `radio` — options: `Yes`; `No`


### Special requirements / comments

- **Special requirements / comments** — `textarea`


### Contact details

- **Name of Company** — `text`
- **Contact Person Name** — `text`
- **Address** — `textarea`
- **Country** — `text`
- **Office Phone** — `tel`
- **Mobile Phone** — `tel`
- **Email ID** — `email`


### Project details

- **Location for Installation of Line** — `text`
- **Required Installation Month** — `text`
- **Required Installation Year** — `number`
- **Nearest sea port (if project not in India)** — `text`


---

## Cut to Length Lines

**Website route/slug:** `cut-to-length-lines`  
**Source PDF:** `Product-Enquiry-Form-Cut-to-Length-Line(20260913-063906).pdf`


### Material to be processed

- **Type of Material** — `checkbox` — options: `Low Carbon Steel`; `Medium Carbon Steel`; `High Carbon Steel`; `Stainless Steel`; `Others` — include free-text Other field
- **Material Width - Minimum** — `number`
- **Material Width - Maximum** — `number`
- **Material Thickness - Minimum** — `number`
- **Material Thickness - Maximum** — `number`
- **Coil Weight - Maximum** — `number`
- **UTS - Maximum** — `number`
- **Yield Strength - Minimum** — `number`
- **Yield Strength - Maximum** — `number`
- **Input Flatness** — `number` — unit: `I Units`
- **Stack Weight Required - Maximum** — `number`
- **Cut Length - Minimum** — `number`
- **Cut Length - Maximum** — `number`
- **Cutting Accuracy on Length (+/-)** — `number`
- **Cutting Accuracy on Diagonal (+/-)** — `number`


### Production requirements and working hours

- **Surface Criticality Level** — `radio` — options: `Extremely High (Auto Grade CR Steel/Coated Steel/Al/Brass&Cu)`; `Very High (For white goods CR Steel/Coated Steel/Al/Brass&Cu)`; `Reasonable (For non-surface critical applications)`
- **Surface Criticality** — `radio` — options: `Both sides of the sheet`; `One side of the sheet`
- **Annual Production Required** — `number`
- **Working hours per year** — `number`
- **Estimated Product Mix** — `table` — columns: `Material Width`, `Material Thickness`, `Cut Length`, `Coil Weight`, `Annual Production`


### Specific requirements

- **Electrical Supplier Preference, if any** — `text`
- **Hydraulics Supplier Preference, if any** — `text`
- **Electrical Automation Level** — `radio` — options: `Low`; `Moderate`; `High`; `Very High`
- **Electrical Voltage** — `number` — unit: `Volts`
- **Electrical Frequency** — `number` — unit: `Hz`


### Special requirements / comments

- **Special requirements / comments** — `textarea`


### Contact details

- **Name of Company** — `text`
- **Contact Person Name** — `text`
- **Address** — `textarea`
- **Country** — `text`
- **Office Phone** — `tel`
- **Mobile Phone** — `tel`
- **Email ID** — `email`


### Project details

- **Location for Installation of Line** — `text`
- **Required Installation Month** — `text`
- **Required Installation Year** — `number`
- **Nearest sea port (if project not in India)** — `text`


---

## Electrolytic Degreasing Line

**Website route/slug:** `electrolytic-cleaning-lines`  
**Source PDF:** `Product-Enquiry-Form-Electrolytic-Cleaning-Line(20260913-063905).pdf`


### Material to be processed

- **Type of Material** — `checkbox` — options: `Low Carbon Steel`; `Medium Carbon Steel`; `High Carbon Steel`; `Galvanised Steel`; `Color Coated Steel`; `Stainless Steel`; `Others` — include free-text Other field
- **Material Width - Minimum** — `number`
- **Material Width - Maximum** — `number`
- **Material Thickness - Minimum** — `number`
- **Material Thickness - Maximum** — `number`
- **Coil Weight - Maximum** — `number`
- **UTS - Maximum** — `number`
- **Yield Strength - Minimum** — `number`
- **Yield Strength - Maximum** — `number`
- **Incoming Oil on strip (max.)** — `number` — unit: `gm / m²`
- **Incoming Iron Fines (max.)** — `number` — unit: `gm / m²`


### Production requirements and working hours

- **Degreasing level required** — `radio` — options: `Less than 90% removal of oil and iron fines`; `> 95% removal of oil and iron fines`
- **Annual Production Required (in full line)** — `number`
- **Working hours per year** — `number`
- **Process Line Speed (if part of process line)** — `number` — note: Source form does not provide a reliable speed unit; do not invent one without confirmation.
- **Tension at input (if process line)** — `number` — note: Source labels this as at input to tension levelling section.
- **Tension at output (if process line)** — `number` — note: Source labels this as at output to tension levelling section.
- **Estimated Product Mix** — `table` — columns: `Material Width`, `Material Thickness`, `Coil Weight`, `Annual Production`


### Specific requirements

- **Electrical Supplier Preference, if any** — `text`
- **Hydraulics Supplier Preference, if any** — `text`
- **Electrical Automation Level** — `radio` — options: `Low`; `Moderate`; `High`; `Very High`
- **Electrical Voltage** — `number` — unit: `Volts`
- **Electrical Frequency** — `number` — unit: `Hz`


### Special requirements / comments

- **Special requirements / comments** — `textarea`


### Contact details

- **Name of Company** — `text`
- **Contact Person Name** — `text`
- **Address** — `textarea`
- **Country** — `text`
- **Office Phone** — `tel`
- **Mobile Phone** — `tel`
- **Email ID** — `email`


### Project details

- **Location for Installation of Line** — `text`
- **Required Installation Month** — `text`
- **Required Installation Year** — `number`
- **Nearest sea port (if project not in India)** — `text`


---

## Galvanizing Line / Metal Coating Line

**Website route/slug:** `continuous-galvanizing-lines`  
**Source PDF:** `Product-Enquiry-Form-Galvanizing-Line.pdf`


### General line details

- **Furnace Type** — `checkbox` — options: `Non-Ox with annealing`; `Non-Ox heat to coat`; `Fully radiant tube type`
- **Furnace Configuration** — `checkbox` — options: `Fully vertical`; `Fully horizontal`; `L shape / inverted U entry`
- **Applications** — `checkbox` — options: `Automobile grade`; `White goods`; `Roofing and general commercial requirements`


### Material to be processed

- **Type of Material** — `checkbox` — options: `Cold rolled carbon steel`; `Hot rolled carbon steel`
- **Material Width - Minimum** — `number`
- **Material Width - Maximum** — `number`
- **Material Thickness - Minimum** — `number`
- **Material Thickness - Maximum** — `number`
- **Coil Weight - Maximum** — `number`
- **UTS - Maximum** — `number`
- **Yield Strength - Minimum** — `number`
- **Yield Strength - Maximum** — `number`


### Fuel details

- **Type of Fuel** — `text`
- **Calorific Value** — `number`


### Coating specifications

- **Coating Type** — `checkbox` — options: `Zinc (Galvanized)`; `Aluminium - Zinc`; `Zinc-Aluminium-Magnesium`
- **Coating Post Process** — `checkbox` — options: `No annealing`; `Annealing`
- **Coating Weight - Minimum** — `number` — unit: `gm/m²`
- **Coating Weight - Maximum** — `number` — unit: `gm/m²`
- **Passivation** — `checkbox` — options: `Chrome based`; `Resin based`; `Other` — include free-text Other field
- **Passivation Coat PMT - Maximum** — `number` — unit: `°C`


### Production requirements and working hours

- **Annual Production Required** — `number`
- **Working hours per year** — `number`
- **Estimated Product Mix** — `table` — columns: `Material Width`, `Material Thickness`, `Coil Weight`, `Annual Production`


### Specific requirements

- **Electrical Supplier Preference, if any** — `text`
- **Hydraulics Supplier Preference, if any** — `text`
- **Electrical Automation Level** — `radio` — options: `Low`; `Moderate`; `High`; `Very High`
- **Electrical Voltage** — `number` — unit: `Volts`
- **Electrical Frequency** — `number` — unit: `Hz`


### Special requirements / comments

- **Special requirements / comments** — `textarea`


### Contact details

- **Name of Company** — `text`
- **Contact Person Name** — `text`
- **Address** — `textarea`
- **Country** — `text`
- **Office Phone** — `tel`
- **Mobile Phone** — `tel`
- **Email ID** — `email`


### Project details

- **Location for Installation of Line** — `text`
- **Required Installation Month** — `text`
- **Required Installation Year** — `number`
- **Nearest sea port (if project not in India)** — `text`


---

## Colour Coating Lines

**Website route/slug:** `colour-coating-lines`  
**Source PDF:** `Product-Enquiry-Form-Colour-Coating-Lines(20260913-063908).pdf`


> **Source anomaly:** In the source PDF, the Applications area contains an extra option labelled 'Infra Red (electric)' that duplicates an oven-type label and appears inconsistent. Keep it documented but do not render that option in the production web form unless MAS confirms it is intentional.


### General line details

- **Oven Type** — `checkbox` — options: `Infra Red (electric)`; `Infra Red (Gas fired)`; `Convection Type`
- **Application** — `checkbox` — options: `Automobile Grade`; `White Goods`; `Roofing and general commercial requirements`


### Material to be processed

- **Type of Material** — `checkbox` — options: `Cold Rolled Carbon Steel`; `Hot Rolled Carbon Steel`; `Galvanised Steel`; `Color Coated Steel`; `Brass / Cu Alloys`; `Stainless Steel`
- **Material Width - Minimum** — `number`
- **Material Width - Maximum** — `number`
- **Material Thickness - Minimum** — `number`
- **Material Thickness - Maximum** — `number`
- **Coil Weight - Maximum** — `number`
- **UTS - Maximum** — `number`
- **Yield Strength - Minimum** — `number`
- **Yield Strength - Maximum** — `number`


### Fuel details

- **Type of Fuel** — `text`
- **Calorific Value** — `number`


### Paint specifications

- **Prime Coating Thickness - Minimum** — `number` — unit: `microns`
- **Prime Coating Thickness - Maximum** — `number` — unit: `microns`
- **Finish Coating Thickness - Minimum** — `number` — unit: `microns`
- **Finish Coating Thickness - Maximum** — `number` — unit: `microns`
- **Paint Category** — `radio` — options: `Water based`; `Solvent based`
- **Solvent based - specify** — `text`
- **Solid content** — `number` — unit: `%`
- **Paint Type** — `checkbox` — options: `Polyester`; `Modified Polyester`; `Polyurethane`; `Modified Polyurethane`; `PVDF`; `Modified PVDF`


### Production requirements and working hours

- **Annual Production Required** — `number`
- **Working hours per year** — `number`
- **Estimated Product Mix** — `table` — columns: `Material Width`, `Material Thickness`, `Coil Weight`, `Annual Production`


### Specific requirements

- **Electrical Supplier Preference, if any** — `text`
- **Hydraulics Supplier Preference, if any** — `text`
- **Electrical Automation Level** — `radio` — options: `Low`; `Moderate`; `High`; `Very High`
- **Electrical Voltage** — `number` — unit: `Volts`
- **Electrical Frequency** — `number` — unit: `Hz`


### Special requirements / comments

- **Special requirements / comments** — `textarea`


### Contact details

- **Name of Company** — `text`
- **Contact Person Name** — `text`
- **Address** — `textarea`
- **Country** — `text`
- **Office Phone** — `tel`
- **Mobile Phone** — `tel`
- **Email ID** — `email`


### Project details

- **Location for Installation of Line** — `text`
- **Required Installation Month** — `text`
- **Required Installation Year** — `number`
- **Nearest sea port (if project not in India)** — `text`


---

## Rewinding / Recoiling Lines

**Website route/slug:** `rewinding-trimming-lines`  
**Source PDF:** `Product-Enquiry-Form-Rewinding-Line.pdf`


> **Source anomaly:** The source PDF includes the same 'Special unit requirements' options used on the Slitting form (Korflex, Injecta, Tunstile, Shimless Tooling, Spare Slitter Head). Preserve these in the reference but confirm with MAS before exposing all of them on the production Rewinding page.


### Material to be processed

- **Type of Material** — `checkbox` — options: `Cold Rolled Carbon Steel`; `Hot Rolled Carbon Steel`; `Galvanised Steel`; `Colour Coated Steel`; `Brass / Cu Alloys`; `Stainless Steel`; `Aluminium`
- **Material Width - Minimum** — `number`
- **Material Width - Maximum** — `number`
- **Material Thickness - Minimum** — `number`
- **Material Thickness - Maximum** — `number`
- **Coil Weight - Maximum** — `number`
- **UTS - Maximum** — `number`
- **Yield Strength - Minimum** — `number`
- **Yield Strength - Maximum** — `number`
- **Edge Trim Width Required - Minimum** — `number`
- **Edge Trim Width Required - Maximum** — `number`


### Production requirements and working hours

- **Surface Criticality Level** — `radio` — options: `Extremely High (Auto Grade CR Steel/Coated Steel/Al/Brass&Cu)`; `Very High (For white goods CR Steel/Coated Steel/Al/Brass&Cu)`; `Reasonable (For non-surface critical applications)`
- **Surface Criticality** — `radio` — options: `Both sides of the sheet`; `One side of the sheet`
- **Annual Production Required** — `number`
- **Working hours per year** — `number`
- **Estimated Product Mix** — `table` — columns: `Material Width`, `Material Thickness`, `Coil Weight`, `Annual Production`


### Specific requirements

- **Electrical Supplier Preference, if any** — `text`
- **Hydraulics Supplier Preference, if any** — `text`
- **Electrical Automation Level** — `radio` — options: `Low`; `Moderate`; `High`; `Very High`
- **Electrical Voltage** — `number` — unit: `Volts`
- **Electrical Frequency** — `number` — unit: `Hz`


### Special unit requirements

- **Korflex Unit** — `radio` — options: `Yes`; `No`
- **Injecta System** — `radio` — options: `Yes`; `No`
- **Tunstile** — `radio` — options: `Yes`; `No`
- **Shimless Tooling** — `radio` — options: `Yes`; `No`
- **Spare Slitter Head** — `radio` — options: `Yes`; `No`


### Special requirements / comments

- **Special requirements / comments** — `textarea`


### Contact details

- **Name of Company** — `text`
- **Contact Person Name** — `text`
- **Address** — `textarea`
- **Country** — `text`
- **Office Phone** — `tel`
- **Mobile Phone** — `tel`
- **Email ID** — `email`


### Project details

- **Location for Installation of Line** — `text`
- **Required Installation Month** — `text`
- **Required Installation Year** — `number`
- **Nearest sea port (if project not in India)** — `text`


---

## Slitting Lines

**Website route/slug:** `slitting-lines`  
**Source PDF:** `Product-Enquiry-Form-Slitting-Line(20260913-063908).pdf`


### Material to be processed

- **Type of Material** — `checkbox` — options: `Cold Rolled Carbon Steel`; `Hot Rolled Carbon Steel`; `Galvanised Steel`; `Colour Coated Steel`; `Brass / Cu Alloys`; `Stainless Steel`; `Aluminium`
- **Material Width - Minimum** — `number`
- **Material Width - Maximum** — `number`
- **Material Thickness - Minimum** — `number`
- **Material Thickness - Maximum** — `number`
- **Coil Weight - Maximum** — `number`
- **UTS - Maximum** — `number`
- **Yield Strength - Minimum** — `number`
- **Yield Strength - Maximum** — `number`
- **Slit Width Required - Minimum** — `number`
- **Slit Width Required - Maximum** — `number`
- **Number of Cuts - Maximum** — `number` — note: Source note: No. of cuts = No. of slit mults + 1


### Production requirements and working hours

- **Surface Criticality Level** — `radio` — options: `Extremely High (Auto Grade CR Steel/Coated Steel/Al/Brass&Cu)`; `Very High (For white goods CR Steel/Coated Steel/Al/Brass&Cu)`; `Reasonable (For non-surface critical applications)`
- **Surface Criticality** — `radio` — options: `Both sides of the sheet`; `One side of the sheet`
- **Annual Production Required** — `number`
- **Working hours per year** — `number`
- **Estimated Product Mix** — `table` — columns: `Material Width`, `Material Thickness`, `Coil Weight`, `Annual Production`


### Specific requirements

- **Electrical Supplier Preference, if any** — `text`
- **Hydraulics Supplier Preference, if any** — `text`
- **Electrical Automation Level** — `radio` — options: `Low`; `Moderate`; `High`; `Very High`
- **Electrical Voltage** — `number` — unit: `Volts`
- **Electrical Frequency** — `number` — unit: `Hz`


### Special unit requirements

- **Korflex Unit** — `radio` — options: `Yes`; `No`
- **Injecta System** — `radio` — options: `Yes`; `No`
- **Tunstile** — `radio` — options: `Yes`; `No`
- **Shimless Tooling** — `radio` — options: `Yes`; `No`
- **Spare Slitter Head** — `radio` — options: `Yes`; `No`


### Special requirements / comments

- **Special requirements / comments** — `textarea`


### Contact details

- **Name of Company** — `text`
- **Contact Person Name** — `text`
- **Address** — `textarea`
- **Country** — `text`
- **Office Phone** — `tel`
- **Mobile Phone** — `tel`
- **Email ID** — `email`


### Project details

- **Location for Installation of Line** — `text`
- **Required Installation Month** — `text`
- **Required Installation Year** — `number`
- **Nearest sea port (if project not in India)** — `text`


---

## Tension Levelling Lines

**Website route/slug:** `tension-levelling-lines`  
**Source PDF:** `Product-Enquiry-Form-Tension-Levelling(20260913-063908).pdf`


> **Source anomaly:** The source form's Process Line Speed row is followed by wording normally used for annual production ('In / Working hours per year'). The source does not provide a reliable speed unit. Do not invent or display a unit until MAS confirms it.


### Material to be processed

- **Type of Material** — `checkbox` — options: `Low Carbon Steel`; `Medium Carbon Steel`; `High Carbon Steel`; `Colour Coated Steel`; `Galvanised Steel`; `Stainless Steel`; `Others` — include free-text Other field
- **Material Width - Minimum** — `number`
- **Material Width - Maximum** — `number`
- **Material Thickness - Minimum** — `number`
- **Material Thickness - Maximum** — `number`
- **Coil Weight - Maximum** — `number`
- **UTS - Maximum** — `number`
- **Yield Strength - Minimum** — `number`
- **Yield Strength - Maximum** — `number`


### Production requirements and working hours

- **Input Flatness** — `number` — unit: `I Units`
- **Output Flatness** — `number` — unit: `I Units`
- **Elongation Required** — `number` — unit: `%`
- **Full line or inline levelling section** — `radio` — options: `Full Tension Levelling Line`; `Inline Tension Levelling Section on a process line`
- **Annual Production Required (if full line)** — `number`
- **Working hours per year** — `number`
- **Process Line Speed (if part of process line)** — `number` — note: Source does not provide a reliable speed unit.
- **Tension at input (if process line)** — `number` — note: Source: at input to tension levelling section
- **Tension at output (if process line)** — `number` — note: Source: at output to tension levelling section
- **Estimated Product Mix** — `table` — columns: `Material Width`, `Material Thickness`, `Coil Weight`, `Annual Production`


### Specific requirements

- **Electrical Supplier Preference, if any** — `text`
- **Hydraulics Supplier Preference, if any** — `text`
- **Electrical Automation Level** — `radio` — options: `Low`; `Moderate`; `High`; `Very High`
- **Electrical Voltage** — `number` — unit: `Volts`
- **Electrical Frequency** — `number` — unit: `Hz`


### Special requirements / comments

- **Special requirements / comments** — `textarea`


### Contact details

- **Name of Company** — `text`
- **Contact Person Name** — `text`
- **Address** — `textarea`
- **Country** — `text`
- **Office Phone** — `tel`
- **Mobile Phone** — `tel`
- **Email ID** — `email`


### Project details

- **Location for Installation of Line** — `text`
- **Required Installation Month** — `text`
- **Required Installation Year** — `number`
- **Nearest sea port (if project not in India)** — `text`
