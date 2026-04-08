## MODIFIED Requirements

### Requirement: CandidateForm integrates PersonalInfoSection into AddCandidate page
The CandidateForm component SHALL be rendered inside the AddCandidate page at `/candidates/add`. The form SHALL render both the PersonalInfoSection and the EducationSection, with EducationSection appearing below PersonalInfoSection.

#### Scenario: AddCandidate page shows the form with both sections
- **WHEN** the user navigates to `/candidates/add`
- **THEN** the page SHALL display the CandidateForm with the PersonalInfoSection fields followed by the EducationSection

#### Scenario: Education section appears below personal info
- **WHEN** the CandidateForm is rendered
- **THEN** the EducationSection SHALL appear after the PersonalInfoSection and before the submit button
