## MODIFIED Requirements

### Requirement: CandidateForm integrates PersonalInfoSection into AddCandidate page
The CandidateForm component SHALL be rendered inside the AddCandidate page at `/candidates/add`. The form SHALL render the PersonalInfoSection, the EducationSection, and the WorkExperienceSection, with EducationSection appearing below PersonalInfoSection and WorkExperienceSection appearing below EducationSection.

#### Scenario: AddCandidate page shows the form with all sections
- **WHEN** the user navigates to `/candidates/add`
- **THEN** the page SHALL display the CandidateForm with the PersonalInfoSection fields, followed by the EducationSection, followed by the WorkExperienceSection

#### Scenario: Work experience section appears below education
- **WHEN** the CandidateForm is rendered
- **THEN** the WorkExperienceSection SHALL appear after the EducationSection and before the submit button

#### Scenario: Form submit validates all sections
- **WHEN** the user submits the form
- **THEN** validation SHALL run for personal info, education, and work experience sections simultaneously, displaying all errors
