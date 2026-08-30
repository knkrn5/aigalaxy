import z from "zod";

export class DebateValidator {
  private constructor() {}

  public static readonly debateTitleSchema = z.object({
    debateId: z.uuid("Invalid debateId format"),
    userGivenTopic: z.string().trim().min(1, "User topic input is required"),
    debateTitle: z.string().trim().min(1, "Debate title is required"),
  });
}
