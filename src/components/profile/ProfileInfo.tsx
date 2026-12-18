import styled from "@emotion/styled";
import type { StudyDirection } from "../../types/profile";
import { useTheme, type Theme } from "../../context/ThemeContext";

interface ProfileInfoProps {
  name: string;
  url: string;
  organizationBadge?: string;
  directions: StudyDirection[];
}

const InfoBlock = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  min-width: 0;
  width: 100%;
`;

const Row = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
    width: 100%;
`;

const Name = styled.h2`
  margin: 0;
  font-size: 28px;
  line-height: 1.2;
  font-weight: 700;
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  width: fit-content;
  padding: 4px 10px;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  background-color: #eef2ff;
  color: #1d4ed8;
`;

const Link = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
  color: #374151;
  text-decoration: none;
  font-size: 16px;
`;

const List = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
    width: 100%;
`;

const DirectionRow = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 10px;
    width: 100%;
`;

const MetaBadge = styled.span`
  display: inline-flex;
  align-items: center;
  width: fit-content;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 500;
  background-color: #f3f4f6;
  color: #1f2937;
  white-space: nowrap;
`;

export function ProfileInfo({
  name,
  url,
  organizationBadge,
  directions,
}: ProfileInfoProps) {
  return (
    <InfoBlock>
      <Row>
        <Name>{name}</Name>
        {organizationBadge ? <Badge>{organizationBadge}</Badge> : null}
        <Link href={url} target="_blank" rel="noopener">
          <span>{url}</span>
        </Link>

        <List>
          {directions.map((item) => (
            <DirectionRow key={item.id}>
              <MetaBadge>{item.group}</MetaBadge>
              <MetaBadge>{item.course}</MetaBadge>
              <MetaBadge>{item.direction}</MetaBadge>
            </DirectionRow>
          ))}
        </List>
      </Row>
    </InfoBlock>
  );
}
