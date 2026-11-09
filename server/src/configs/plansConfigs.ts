// const planLimits: Partial<Record<SubscriptionTypes, { maxRequests: number; maxTokens: number }>> = {
//           free: { maxRequests: 10, maxTokens: 1000 },
//           basic: { maxRequests: 100, maxTokens: 10000 },
//         };
        
// const plans = {
//   starter: {
//     planid: "starter",
//     maxRequests: 100,
//     maxTokens: 10000,
//   },
//   pro: {
//     planid: "pro",
//     maxRequests: 1000,
//     maxTokens: 100000,
//   },
// };

// export type PlansName = keyof typeof plans;

// export class PlansConfig {
//   /*  public planId: string;
//     public maxRequests: number;
//     public maxTokens: number;

//     constructor(public readonly planName: string) {
//         this.planName = planName;
//         const plan = plans[planName as keyof typeof plans];
//         if (!plan) {
//             throw new Error(`Plan with name ${planName} not found`);
//         }
//         this.maxRequests = plan.maxRequests;
//         this.maxTokens = plan.maxTokens;
//         this.planId = plan.planid;
//     } */

//   /* public static checkPlan(planName: string): boolean {
//         const plan = plans[planName as keyof typeof plans];
//         return !!plan;
//     } */

//   public getPlanId(planName: PlansName): string {
//     const plan = plans[planName];
//     return plan.planid;
//   }
// }
