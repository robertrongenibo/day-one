import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "urp5kylf",
  dataset: "production",
  apiVersion: "2023-01-01",
  useCdn: false,
});