import Image from 'next/image';

export default function BackgroundWatermarks() {
  return (
    <>
      {/* Bull Market Background */}
      <div className="bg-watermark bull-watermark">
        <Image
          src="/assets/bgOne.jpg"
          alt="Bull Market Background"
          width={800}
          height={600}
          className="grayscale"
          priority={false}
        />
      </div>

      {/* Bear Market Background */}
      <div className="bg-watermark bear-watermark">
        <Image
          src="/assets/bgOne.jpg"
          alt="Bear Market Background"
          width={800}
          height={600}
          className="grayscale"
          priority={false}
        />
      </div>
    </>
  );
}