## ADDED Requirements

### Requirement: Notification component displays messages
The Notification component SHALL render a message with a visual type indicator. It MUST support `success` and `error` types with distinct styling.

#### Scenario: Success notification displayed
- **WHEN** a notification of type `success` is rendered with a message
- **THEN** the component displays the message with success styling (green/positive visual indicator)

#### Scenario: Error notification displayed
- **WHEN** a notification of type `error` is rendered with a message
- **THEN** the component displays the message with error styling (red/negative visual indicator)

### Requirement: Notification auto-dismisses after timeout
The Notification component SHALL automatically close after 5 seconds.

#### Scenario: Auto-dismiss after 5 seconds
- **WHEN** a notification is displayed
- **THEN** it automatically disappears after 5 seconds

### Requirement: Notification can be manually closed
The Notification component SHALL include a close button that allows the user to dismiss it before the auto-dismiss timeout.

#### Scenario: User closes notification manually
- **WHEN** user clicks the close button on a notification
- **THEN** the notification disappears immediately

### Requirement: Success message content
When a candidate is added successfully, the notification MUST display the text "Candidato a\u00f1adido exitosamente al sistema".

#### Scenario: Candidate added success message
- **WHEN** candidate creation succeeds
- **THEN** a success notification displays "Candidato a\u00f1adido exitosamente al sistema"
