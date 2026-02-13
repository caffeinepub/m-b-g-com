import { useState } from 'react';
import { useActor } from './useActor';
import type { CreateContactData } from '../backend';

export function useContactSubmission() {
  const { actor } = useActor();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const submitContact = async (formData: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => {
    if (!actor) {
      setIsError(true);
      return;
    }

    setIsSubmitting(true);
    setIsSuccess(false);
    setIsError(false);

    try {
      const contactData: CreateContactData = {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
        contactType: 'general',
      };

      await actor.createContact(contactData);
      setIsSuccess(true);
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    submitContact,
    isSubmitting,
    isSuccess,
    isError,
  };
}
