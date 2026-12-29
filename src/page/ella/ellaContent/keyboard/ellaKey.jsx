import ellaSprite from "../../../../assets/ella2-2.png";

export default function EllaKey({imgPose,imgSize,scale}){
    const url = ellaSprite;
    return <div className="ellaKey" style={{
        backgroundImage:`url('${url}')`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: `${imgPose[0]*scale}px ${imgPose[1]*scale}px`,
        backgroundSize: `${imgSize[0]*scale}px ${imgSize[1]*scale}px`
        }}>
    </div>
}
