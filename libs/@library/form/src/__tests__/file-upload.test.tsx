import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MantineProvider } from '@inexture/core';
import { FormProvider, useForm } from 'react-hook-form';
import { FileUpload } from '../components/upload/file-upload';
import { fileIConsStatic } from '../components/upload/extensions';

const EditForm = ({ url }: { url: string }) => {
  const methods = useForm({ defaultValues: { attachment: url } });
  return createElement(FormProvider, methods, createElement(FileUpload, { name: 'attachment' }));
};

describe('FileUpload with an already-uploaded file as its value', () => {
  it('renders the PDF icon for a stored PDF URL', () => {
    const html = renderToStaticMarkup(
      createElement(
        MantineProvider,
        null,
        createElement(EditForm, { url: 'https://cdn.example.com/files/invoice.pdf?sig=abc' }),
      ),
    );
    const pdfIcon = fileIConsStatic.find((item) => item.extension === 'pdf')?.icon;
    expect(html).toMatch(/<img[^>]*alt="AcceptedFile"[^>]*>/);
    expect(html).toContain(`src="${pdfIcon}"`);
    expect(html).toContain('invoice.pdf');
  });
});
