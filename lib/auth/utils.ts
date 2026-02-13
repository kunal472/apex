import { auth } from "@clerk/nextjs/server";

export async function getCurrentTenantId() {
    const { orgId } = await auth();
    return orgId;
}
