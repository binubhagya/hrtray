import { handleFormSubmission } from "@/lib/form-submission";
import { validateContact } from "@/lib/validation";

export function POST(request: Request) {
  return handleFormSubmission(request, {
    collection: "contact-submissions",
    validate: validateContact,
    failureMessage: "Sorry, we couldn’t send your message. Please try again later.",
  });
}
