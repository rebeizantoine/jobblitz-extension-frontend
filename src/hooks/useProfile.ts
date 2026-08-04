import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getProfile, updateProfile } from "@/services/profileService";
import type { Profile } from "@/types";

export function getGetProfileQueryKey() {
  return ["profile"];
}

export function useGetProfile() {
  return useQuery({
    queryKey: getGetProfileQueryKey(),
    queryFn: getProfile,
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: getGetProfileQueryKey(),
      });
    },
  });
}

export type {
  Profile,
  WorkExperience,
  Education,
  Skill,
  Certification,
  SocialLink,
} from "@/types";
