import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { Config } from "@/Config";

interface DetectionRequest {
    image: string;
}

interface DetectionResponse {
    ingredients: string[];
}

const AZURE_OPENAI_URL = `${Config.AZURE_OPENAI_URL}/openai/deployments/${Config.AZURE_OPENAI_DEPLOYMENT_ID}/chat/completions?api-version=${Config.AZURE_OPENAI_API_VERSION}`;
const AZURE_OPENAI_KEY = Config.AZURE_OPENAI_API_KEY;

export const detectOpenAI = createApi({
    reducerPath: "detectOpenAI",
    baseQuery: fetchBaseQuery({
      baseUrl: "",
      prepareHeaders: (headers) => {
        headers.set("Content-Type", "application/json");
        headers.set("api-key", AZURE_OPENAI_KEY);
        return headers;
      },
    }),
    endpoints: (build) => ({
      detectImage: build.mutation<DetectionResponse, DetectionRequest>({
        query: (data) => ({
          url: AZURE_OPENAI_URL,
          method: "POST",
          body: {
            model: "gpt-4o-mini",
            messages: [
              {
                role: "user",
                content: [
                  {
                    type: "text",
                    text: `Please analyze the ingredients in this image and return the response in the following JSON format:
                    {
                        "ingredients": [array of ingredient names]
                    }
                    Only return valid JSON. Do not wrap it inside markdown or code block.`,
                  },
                  {
                    type: "image_url",
                    image_url: {
                      url: `data:image/jpeg;base64,${data.image}`,
                    },
                  },
                ],
              },
            ],
          },
        }),
        transformResponse: (response: any): DetectionResponse => {
          let content = response?.choices?.[0]?.message?.content?.trim();

          if (content.startsWith("```")) {
            content = content.replace(/```(?:json)?/g, "").replace(/```/g, "").trim();
          }
  
          try {
            return JSON.parse(content);
          } catch (err) {
            throw new Error("Failed to parse response from OpenAI");
          }
        },
      }),
    }),
});

export const { useDetectImageMutation: useDetectImageMutationFromOpenAI } = detectOpenAI;