"use server";

import { revalidatePath } from "next/cache";
import { auth } from "@/auth";

export async function refreshPage(path: string) {
    revalidatePath(path);
};

export async function getCurrentUserId(): Promise<string | undefined> {
    const session = await auth();
    return session?.user?.id;
};