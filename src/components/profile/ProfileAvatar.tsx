import styled from "@emotion/styled";

interface ProfileAvatarProps {
  src: string;
  alt: string;
}

const AvatarFrame = styled.div`
  width: 220px;
  height: 220px;
  flex-shrink: 0;
  border-radius: 16px;
  overflow: hidden;
  background-color: #e5e7eb;

  @media (max-width: 768px) {
    width: 100%;
    max-width: 260px;
    height: auto;
  }
`;

const AvatarImage = styled.img`
    width: 100%;
    height: 100%;
    display: block;
`

export function ProfileAvatar({src, alt}: ProfileAvatarProps) {
    return (
        <AvatarFrame>
            <AvatarImage src={src} alt={alt}></AvatarImage>
        </AvatarFrame>
    )
}