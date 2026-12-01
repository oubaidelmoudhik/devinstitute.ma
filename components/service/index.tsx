import ServiceArea from "./ServiceArea";
import ServiceAbout from "./ServiceAbout";
import Cta2Area from "../home/Cta2Area";
import Breacrumb from "../common/Breacrumb";

const Service = () => {
  return (
    <>
      <Breacrumb
        title="Services"
        subtitle="Services"
        background="/assets/img/bg-img/services.webp"
        isMainHeading={true}
      />
      <ServiceArea />
      <ServiceAbout />
      <Cta2Area />
    </>
  );
};

export default Service;
