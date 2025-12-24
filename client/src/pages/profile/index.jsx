import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";

import AboutSection from "../../components/profile/AboutSection";
import EducationSection from "../../components/profile/EducationSection";
import ExperienceSection from "../../components/profile/ExperienceSection";
import ProfileHeader from "../../components/profile/ProfileHeader";
import SkillsSection from "../../components/profile/SkillsSection";
import axiosInstance from "../../lib/axios";
import ProfileLoadingSkeleton from "../../components/skeletons/ProfileLoadingSkeleton";

const ProfilePage = () => {
  const { username } = useParams();
  const queryClient = useQueryClient();

  const { data: authUser, isPending } = useQuery({
    queryKey: ["authUser"],
  });

  const { data: userProfile, isPending: isUserProfileLoading } = useQuery({
    queryKey: ["userProfile", username],
    queryFn: () => axiosInstance.get(`/users/user/${username}`),
  });

  const { mutate: updateProfile } = useMutation({
    mutationFn: async (updatedData) => {
      await axiosInstance.put("/users/user/update/profile", updatedData);
    },
    onSuccess: () => {
      toast.success("Profile updated successfully");
      queryClient.invalidateQueries(["userProfile", username]);
    },
  });

  if (isPending || isUserProfileLoading) {
    return <ProfileLoadingSkeleton />;
  }

  const isOwnProfile = authUser.username === userProfile.data?.data.username;
  const userData = isOwnProfile ? authUser : userProfile.data?.data;

  const handleSave = (updatedData) => {
    updateProfile(updatedData);
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <ProfileHeader
        userData={userData}
        isOwnProfile={isOwnProfile}
        onSave={handleSave}
      />
      <AboutSection
        userData={userData}
        isOwnProfile={isOwnProfile}
        onSave={handleSave}
      />
      <ExperienceSection
        userData={userData}
        isOwnProfile={isOwnProfile}
        onSave={handleSave}
      />
      <EducationSection
        userData={userData}
        isOwnProfile={isOwnProfile}
        onSave={handleSave}
      />
      <SkillsSection
        userData={userData}
        isOwnProfile={isOwnProfile}
        onSave={handleSave}
      />
    </div>
  );
};
export default ProfilePage;
