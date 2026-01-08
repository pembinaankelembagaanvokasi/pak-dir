import ProfileHeader from "../ProfileHeader";
import ActionButtons from "../ActionButtons";
import InfoCard from "../InfoCard";

export default function ContactProfile() {
  return (
    <div className="page">
      <ProfileHeader 
      name="Abri Danar Prabawa"
        title="Director of Vocational Institutional Development for Indonesian Migrant Workers"
        avatarSrc="/avatar.png"
        bannerSrc="/banner.jpg"
      />
      <ActionButtons />

      <InfoCard>
        <strong>Profil berhasil tampil 🎉</strong>
      </InfoCard>
    </div>
  );
}
