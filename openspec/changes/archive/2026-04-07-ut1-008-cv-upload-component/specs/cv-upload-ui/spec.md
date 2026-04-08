## ADDED Requirements

### Requirement: CvUploadSection renders a file input for PDF and DOCX
The `CvUploadSection` component SHALL render a file input that accepts `.pdf` and `.docx` files. The input SHALL have the `accept` attribute set to `.pdf,.docx`. A button labeled "Seleccionar archivo" SHALL trigger the file input.

#### Scenario: File input is rendered with correct accept attribute
- **WHEN** the `CvUploadSection` component is rendered
- **THEN** it SHALL contain a file input with `accept=".pdf,.docx"` and a button labeled "Seleccionar archivo"

#### Scenario: Clicking the button opens the file picker
- **WHEN** the user clicks the "Seleccionar archivo" button
- **THEN** the browser file picker SHALL open, filtered to PDF and DOCX files

### Requirement: CvUploadSection displays the selected file name
When a valid file is selected, the component SHALL display the file name to the user.

#### Scenario: File name is shown after selection
- **WHEN** the user selects a file named "curriculum.pdf"
- **THEN** the component SHALL display the text "curriculum.pdf"

### Requirement: CvUploadSection allows removing the selected file
The component SHALL display a remove button when a file is selected. Clicking it SHALL clear the selection.

#### Scenario: Remove button clears the file
- **WHEN** a file is selected and the user clicks the remove button (labeled "Quitar archivo")
- **THEN** the file name SHALL no longer be displayed and the file state SHALL be set to null

### Requirement: CvUploadSection rejects invalid file formats
When the user selects a file that is not PDF or DOCX, the component SHALL show an error message and SHALL NOT set the file in state.

#### Scenario: Selecting a TXT file shows an error
- **WHEN** the user selects a file named "notes.txt"
- **THEN** the component SHALL display the error message "Solo se permiten archivos PDF o DOCX" and the file state SHALL remain null

#### Scenario: Selecting a JPG file shows an error
- **WHEN** the user selects a file named "photo.jpg"
- **THEN** the component SHALL display the error message "Solo se permiten archivos PDF o DOCX" and the file state SHALL remain null

### Requirement: CvUploadSection displays the maximum file size hint
The component SHALL display an informational message indicating the maximum file size of 5 MB.

#### Scenario: Max size hint is visible
- **WHEN** the `CvUploadSection` component is rendered
- **THEN** it SHALL display the text "Tamaño máximo: 5 MB"

### Requirement: CvUploadSection is integrated into CandidateForm
The `CandidateForm` component SHALL render `CvUploadSection` below the `WorkExperienceSection`. The selected file SHALL be stored in `CandidateForm` state as `File | null`.

#### Scenario: CvUploadSection appears in the candidate form
- **WHEN** the `CandidateForm` component is rendered
- **THEN** the `CvUploadSection` SHALL be visible below the work experience section
