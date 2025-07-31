"use server";

import { getProductRecommendations as getProductRecommendationsFlow } from "@/ai/flows/product-recommendations";

export async function fetchProductRecommendations(productDescription: string): Promise<string[]> {
  try {
    const result = await getProductRecommendationsFlow({ productDescription });
    return result.recommendations;
  } catch (error) {
    console.error("Error fetching product recommendations:", error);
    return [];
  }
}
