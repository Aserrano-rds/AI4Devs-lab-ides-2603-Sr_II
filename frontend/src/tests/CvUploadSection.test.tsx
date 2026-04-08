import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CvUploadSection from '../components/candidates/CvUploadSection';

function createFile(name: string, type: string): File {
  return new File(['dummy'], name, { type });
}

describe('CvUploadSection', () => {
  const defaultProps = {
    file: null as File | null,
    error: '',
    onFileSelect: jest.fn(),
    onFileRemove: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the file input with accept=".pdf,.docx"', () => {
    render(<CvUploadSection {...defaultProps} />);
    const input = screen.getByTestId('cv-file-input') as HTMLInputElement;
    expect(input).toBeInTheDocument();
    expect(input.getAttribute('accept')).toBe('.pdf,.docx');
  });

  it('displays the selected file name when a file is provided', () => {
    const file = createFile('curriculum.pdf', 'application/pdf');
    render(<CvUploadSection {...defaultProps} file={file} />);
    expect(screen.getByText('curriculum.pdf')).toBeInTheDocument();
  });

  it('calls onFileSelect when a valid PDF file is selected', () => {
    const onFileSelect = jest.fn();
    render(<CvUploadSection {...defaultProps} onFileSelect={onFileSelect} />);
    const input = screen.getByTestId('cv-file-input') as HTMLInputElement;
    const file = createFile('resume.pdf', 'application/pdf');
    fireEvent.change(input, { target: { files: [file] } });
    expect(onFileSelect).toHaveBeenCalledWith(file);
  });

  it('calls onFileSelect for invalid files (parent validates)', () => {
    const onFileSelect = jest.fn();
    render(<CvUploadSection {...defaultProps} onFileSelect={onFileSelect} />);
    const input = screen.getByTestId('cv-file-input') as HTMLInputElement;
    const file = createFile('notes.txt', 'text/plain');
    fireEvent.change(input, { target: { files: [file] } });
    expect(onFileSelect).toHaveBeenCalledWith(file);
  });

  it('displays the error message when error prop is set', () => {
    render(
      <CvUploadSection
        {...defaultProps}
        error="Solo se permiten archivos PDF o DOCX"
      />,
    );
    expect(
      screen.getByText('Solo se permiten archivos PDF o DOCX'),
    ).toBeInTheDocument();
  });

  it('calls onFileRemove when "Quitar archivo" is clicked', () => {
    const file = createFile('curriculum.pdf', 'application/pdf');
    const onFileRemove = jest.fn();
    render(
      <CvUploadSection {...defaultProps} file={file} onFileRemove={onFileRemove} />,
    );
    fireEvent.click(screen.getByRole('button', { name: /quitar archivo/i }));
    expect(onFileRemove).toHaveBeenCalled();
  });

  it('displays the "Tamaño máximo: 5 MB" hint', () => {
    render(<CvUploadSection {...defaultProps} />);
    expect(screen.getByText('Tamaño máximo: 5 MB')).toBeInTheDocument();
  });

  it('renders the "Seleccionar archivo" button', () => {
    render(<CvUploadSection {...defaultProps} />);
    expect(
      screen.getByRole('button', { name: /seleccionar archivo/i }),
    ).toBeInTheDocument();
  });
});
