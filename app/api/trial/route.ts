import { handleFormSubmission } from "@/lib/form-submission";
import { validateTrial } from "@/lib/validation";

export function POST(request: Request) {
  return handleFormSubmission(request, {
    collection: "trial-leads",
    validate: validateTrial,
    failureMessage: "Sorry, we couldn’t start your trial. Please try again later.",
  });
}
