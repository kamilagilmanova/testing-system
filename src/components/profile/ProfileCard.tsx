import styled from "@emotion/styled";
import type { UserProfile } from "../../types/profile";
import { ProfileAvatar } from "./ProfileAvatar";
import { ProfileInfo } from "./ProfileInfo"; 
import { ProfileActions } from "./ProfileActions"

interface ProfileCardProps {
  profile: UserProfile;
}

const Card = styled.div`
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 32px;
  align-items: start;
`;

const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 0;
`;

export function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <Card>
      <ProfileAvatar
        src={profile.avatar}
        alt={`Фотография профиля: ${profile.name}`}
      ></ProfileAvatar>
      <Content>
        < ProfileInfo
          name={profile.name}
          url={profile.url}
          organizationBadge={profile.organizationBadge}
          directions={profile.directions}
        />
        <ProfileActions />
      </Content>
    </Card>
  );
}
