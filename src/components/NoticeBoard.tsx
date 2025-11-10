import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

const NoticeBoard = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-8 text-center">
          Notice Board
        </h2>
        <Card className="max-w-4xl mx-auto">
          <Tabs defaultValue="students" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="students" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Students
              </TabsTrigger>
              <TabsTrigger value="staff" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Staff
              </TabsTrigger>
            </TabsList>
            <TabsContent value="students" className="p-6">
              <div className="space-y-4">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground justify-start text-left h-auto py-4">
                  <div className="flex flex-col items-start">
                    <span className="font-semibold">Internal Notice For Student Click Here</span>
                    <span className="text-xs opacity-80">Access student portal for latest notices</span>
                  </div>
                </Button>
                <div className="grid gap-3">
                  <div className="p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors cursor-pointer">
                    <p className="font-medium text-foreground">Examination Schedule - Semester End Exam 2024-25</p>
                    <p className="text-sm text-muted-foreground mt-1">Posted: April 15, 2025</p>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors cursor-pointer">
                    <p className="font-medium text-foreground">CAP Round Assistance & Counselling Support</p>
                    <p className="text-sm text-muted-foreground mt-1">Posted: April 10, 2025</p>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors cursor-pointer">
                    <p className="font-medium text-foreground">Hackathon Registration Open - Last Date: April 30</p>
                    <p className="text-sm text-muted-foreground mt-1">Posted: April 8, 2025</p>
                  </div>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="staff" className="p-6">
              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-3">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground justify-start text-left h-auto py-4">
                    <div className="flex flex-col items-start">
                      <span className="font-semibold">Internal Notice For Staff</span>
                      <span className="text-xs opacity-80">Click Here</span>
                    </div>
                  </Button>
                  <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground justify-start text-left h-auto py-4">
                    <div className="flex flex-col items-start">
                      <span className="font-semibold">External Notice For Staff</span>
                      <span className="text-xs opacity-80">Click Here</span>
                    </div>
                  </Button>
                </div>
                <div className="grid gap-3">
                  <div className="p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors cursor-pointer">
                    <p className="font-medium text-foreground">Faculty Development Program - AI in Education</p>
                    <p className="text-sm text-muted-foreground mt-1">Posted: April 12, 2025</p>
                  </div>
                  <div className="p-4 bg-secondary rounded-lg hover:bg-secondary/80 transition-colors cursor-pointer">
                    <p className="font-medium text-foreground">NAAC Documentation - Submit by April 25</p>
                    <p className="text-sm text-muted-foreground mt-1">Posted: April 5, 2025</p>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </section>
  );
};

export default NoticeBoard;
