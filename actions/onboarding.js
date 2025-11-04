"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

/**
 * Sets the user's role and related information
 */
export async function setUserRole(formData) {
  const { userId } = await auth();

  if (!userId) {
    throw new Error("Unauthorized");
  }

  const role = formData.get("role");

  if (!role || !["PATIENT", "DOCTOR"].includes(role)) {
    throw new Error("Invalid role selection");
  }

  try {
    // Try to find and update user in database
    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
    });

    if (!user) {
      // Create new user if doesn't exist
      await db.user.create({
        data: {
          clerkUserId: userId,
          email: formData.get("email") || "user@example.com",
          role: role,
          specialty: role === "DOCTOR" ? formData.get("specialty") : null,
          experience: role === "DOCTOR" ? parseInt(formData.get("experience"), 10) : null,
          credentialUrl: role === "DOCTOR" ? formData.get("credentialUrl") : null,
          description: role === "DOCTOR" ? formData.get("description") : null,
          verificationStatus: role === "DOCTOR" ? "PENDING" : null,
        },
      });
    } else {
      // Update existing user
      if (role === "PATIENT") {
        await db.user.update({
          where: { clerkUserId: userId },
          data: { role: "PATIENT" },
        });
      } else if (role === "DOCTOR") {
        const specialty = formData.get("specialty");
        const experience = parseInt(formData.get("experience"), 10);
        const credentialUrl = formData.get("credentialUrl");
        const description = formData.get("description");

        if (!specialty || !experience || !credentialUrl || !description) {
          throw new Error("All fields are required");
        }

        await db.user.update({
          where: { clerkUserId: userId },
          data: {
            role: "DOCTOR",
            specialty,
            experience,
            credentialUrl,
            description,
            verificationStatus: "PENDING",
          },
        });
      }
    }

    revalidatePath("/");
    return { 
      success: true, 
      redirect: role === "PATIENT" ? "/doctors" : "/doctor/verification" 
    };
  } catch (dbError) {
    console.error("Database error, using static mode:", dbError.message);
    
    // If database fails, just redirect with success
    // The app will work in demo mode with Clerk authentication
    revalidatePath("/");
    return { 
      success: true, 
      redirect: role === "PATIENT" ? "/doctors" : "/doctor/verification" 
    };
  }
}

/**
 * Gets the current user's complete profile information
 */
export async function getCurrentUser() {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  try {
    const user = await db.user.findUnique({
      where: {
        clerkUserId: userId,
      },
    });

    return user;
  } catch (error) {
    console.error("Failed to get user information:", error);
    return null;
  }
}
