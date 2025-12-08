import { mutationGeneric } from "convex/server";
import { v } from "convex/values";

export const CreateNewUser = mutationGeneric({
    args:{
        name:v.string(),
        email:v.string()
    },
    handler:
})