import { KochenkService } from "@/services/kochenk.service";
import { createApiHandler } from "@/utils/api.util";
import { NotFoundError } from "@/utils/error.util";
import { createKochenkRequestSchema, getKochenkByIdRequestSchema } from "@/validation/kochenk.validation";

export class KochenkController {
   public static readonly createKochenk = createApiHandler<typeof createKochenkRequestSchema>(
      async (req) => {
         await KochenkService.createKochenk(req.body);
         return { message: "Kochenk created successfully." };
      },
   );

   public static readonly getKochenkById = createApiHandler<typeof getKochenkByIdRequestSchema>(
      async (req) => {
         const kochenk = await KochenkService.getKochenkById(req.params.kochenkId);
         if (!kochenk) {
            throw new NotFoundError()
         }
         return { data: kochenk };
      },
   );

   public static readonly getKochenks = createApiHandler(async () => {
      const kochenks = await KochenkService.getKochenks();
      return { data: kochenks };
   });
}
