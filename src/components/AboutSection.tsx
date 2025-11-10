import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const AboutSection = () => {
  return (
    <section className="py-16 bg-background" id="about">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <img
              src="./image_3.png"
              alt="D Y Patil College"
              className="rounded-lg shadow-lg w-full"
            />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              About D Y Patil College of Engineering & Technology
            </h2>
            <p className="text-lg mb-2 font-semibold text-accent">
              Accredited 'A' by NAAC
            </p>
            <p className="text-foreground mb-4 leading-relaxed">
              This college is a second institution, among the huge D. Y. Patil group of
              institutions started in the academic year 1984-85 on 6th August 1984. The late,
              Hon. Vasantrao Dada Patil, the former Chief Minister of Maharashtra, a good friend
              of Hon. D. Y. Dada was instrumental in starting this Engineering College.
            </p>
            <p className="text-foreground mb-6 leading-relaxed">
              D. Y. Patil College of Engineering & Technology, Kasaba Bawada, Kolhapur is a
              self-financing Autonomous Institute established in the year 1984 under the
              visionary leadership of Padmashree Dr. D. Y. Patil, Former Governor of Tripura,
              Bihar and West Bengal.
            </p>
            <div className="flex gap-4">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Read More
              </Button>
              <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                Virtual Institute Tour
              </Button>
            </div>
          </div>
        </div>

        <Card className="mt-12 p-6 bg-gradient-to-r from-primary to-primary/80 text-primary-foreground">
          <div className="flex justify-center items-center gap-3">
            <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center">
              <span className="text-3xl">▶</span>
            </div>
            <div>
              <h3 className="text-2xl font-bold">Welcome</h3>
              <p className="text-sm opacity-90">Watch our campus tour video</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default AboutSection;
