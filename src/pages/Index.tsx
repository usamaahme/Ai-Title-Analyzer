import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Upload, CheckCircle2 } from "lucide-react";

const Index = () => {
  const [titleInput, setTitleInput] = useState("");
  const [showTitleResults, setShowTitleResults] = useState(false);
  const [showThumbnailResults, setShowThumbnailResults] = useState(false);
  const [showConsistencyResult, setShowConsistencyResult] = useState(false);

  const mockTitles = [
    { title: "How I Built 3 AI Tools in a Week", score: 9.2 },
    { title: "From Idea to AI: Building Fast Creative Tools", score: 8.6 },
    { title: "The Secret Behind Viral AI Workflows", score: 9.0 },
    { title: "AI-Powered Creativity: My Journey", score: 8.3 },
    { title: "Why Everyone Should Build AI Tools", score: 8.8 },
  ];

  const mockThumbnails = [
    { id: 1, preview: "Thumbnail 1", score: 8.9, feedback: "Bright, clear subject" },
    { id: 2, preview: "Thumbnail 2", score: 7.4, feedback: "Too much text, background clutter" },
    { id: 3, preview: "Thumbnail 3", score: 9.1, feedback: "Balanced composition, strong emotion" },
  ];

  return (
    <div className="min-h-screen p-6 md:p-12">
      <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in duration-700">
        {/* Header */}
        <header className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 mb-2">
            <Sparkles className="w-8 h-8 text-primary" />
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
              AI Creative Workflow Tools
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Prototype demo for internal creative automation
          </p>
        </header>

        {/* Main Content */}
        <Card className="shadow-[var(--shadow-soft)] border-border/50 backdrop-blur-sm">
          <Tabs defaultValue="titles" className="w-full">
            <CardHeader className="border-b border-border/50">
              <TabsList className="grid w-full grid-cols-3 bg-secondary/50">
                <TabsTrigger value="titles" className="data-[state=active]:bg-card data-[state=active]:shadow-sm">
                  Title Analyzer
                </TabsTrigger>
                <TabsTrigger value="thumbnails" className="data-[state=active]:bg-card data-[state=active]:shadow-sm">
                  Thumbnail Analyzer
                </TabsTrigger>
                <TabsTrigger value="consistency" className="data-[state=active]:bg-card data-[state=active]:shadow-sm">
                  Consistency Checker
                </TabsTrigger>
              </TabsList>
            </CardHeader>

            <CardContent className="pt-6">
              {/* Title Analyzer */}
              <TabsContent value="titles" className="space-y-6 mt-0">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="topic-input">Enter a content topic or idea</Label>
                    <Input
                      id="topic-input"
                      placeholder="e.g., Building AI tools for content creators"
                      value={titleInput}
                      onChange={(e) => setTitleInput(e.target.value)}
                      className="bg-background/50"
                    />
                  </div>
                  <Button 
                    onClick={() => setShowTitleResults(true)}
                    className="w-full md:w-auto shadow-sm hover:shadow-md transition-all"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Generate Titles
                  </Button>
                </div>

                {showTitleResults && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="rounded-lg border border-border/50 overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-secondary/30">
                          <tr>
                            <th className="text-left p-4 font-semibold">Suggested Title</th>
                            <th className="text-left p-4 font-semibold w-40">Engagement Score</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/30">
                          {mockTitles.map((item, index) => (
                            <tr key={index} className="hover:bg-secondary/20 transition-colors">
                              <td className="p-4">{item.title}</td>
                              <td className="p-4">
                                <Badge 
                                  variant={item.score >= 9 ? "default" : "secondary"}
                                  className={item.score >= 9 ? "bg-success hover:bg-success/90" : ""}
                                >
                                  {item.score}/10
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-sm text-muted-foreground italic">
                      *Generated titles ranked by predicted engagement potential.
                    </p>
                  </div>
                )}
              </TabsContent>

              {/* Thumbnail Analyzer */}
              <TabsContent value="thumbnails" className="space-y-6 mt-0">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Upload up to 3 thumbnails for analysis</Label>
                    <div className="border-2 border-dashed border-border/50 rounded-lg p-8 text-center hover:border-primary/50 transition-colors cursor-pointer bg-background/30">
                      <Upload className="w-8 h-8 mx-auto mb-3 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        PNG, JPG up to 10MB
                      </p>
                    </div>
                  </div>
                  <Button 
                    onClick={() => setShowThumbnailResults(true)}
                    className="w-full md:w-auto shadow-sm hover:shadow-md transition-all"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Analyze Thumbnails
                  </Button>
                </div>

                {showThumbnailResults && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="rounded-lg border border-border/50 overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-secondary/30">
                          <tr>
                            <th className="text-left p-4 font-semibold">Thumbnail Preview</th>
                            <th className="text-left p-4 font-semibold w-28">Score</th>
                            <th className="text-left p-4 font-semibold">Feedback</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border/30">
                          {mockThumbnails.map((item) => (
                            <tr key={item.id} className="hover:bg-secondary/20 transition-colors">
                              <td className="p-4">
                                <div className="w-24 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded flex items-center justify-center text-xs font-medium">
                                  {item.preview}
                                </div>
                              </td>
                              <td className="p-4">
                                <Badge 
                                  variant={item.score >= 9 ? "default" : item.score >= 8 ? "secondary" : "outline"}
                                  className={item.score >= 9 ? "bg-success hover:bg-success/90" : item.score >= 8 ? "" : "border-warning text-warning"}
                                >
                                  {item.score}
                                </Badge>
                              </td>
                              <td className="p-4 text-sm">{item.feedback}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <p className="text-sm text-muted-foreground italic">
                      *AI vision model scores thumbnails for clarity and emotional impact.
                    </p>
                  </div>
                )}
              </TabsContent>

              {/* Consistency Checker */}
              <TabsContent value="consistency" className="space-y-6 mt-0">
                <div className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <Label>Select Title</Label>
                      <Select>
                        <SelectTrigger className="bg-background/50">
                          <SelectValue placeholder="Choose a generated title" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockTitles.map((item, index) => (
                            <SelectItem key={index} value={item.title}>
                              {item.title}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Select Thumbnail</Label>
                      <Select>
                        <SelectTrigger className="bg-background/50">
                          <SelectValue placeholder="Choose a thumbnail" />
                        </SelectTrigger>
                        <SelectContent>
                          {mockThumbnails.map((item) => (
                            <SelectItem key={item.id} value={item.preview}>
                              {item.preview} (Score: {item.score})
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <Button 
                    onClick={() => setShowConsistencyResult(true)}
                    className="w-full md:w-auto shadow-sm hover:shadow-md transition-all"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Check Consistency
                  </Button>
                </div>

                {showConsistencyResult && (
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <Card className="bg-success/10 border-success/30">
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-success">
                          <CheckCircle2 className="w-5 h-5" />
                          Strong Alignment Detected
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-sm leading-relaxed">
                          The selected title and thumbnail have strong alignment. The thumbnail emotion supports 
                          the curiosity in the title. The visual composition draws attention effectively while 
                          the title promises valuable insights.
                        </p>
                        <div className="pt-2 border-t border-success/20">
                          <p className="text-sm font-medium mb-1">Recommended tweak:</p>
                          <p className="text-sm text-muted-foreground">
                            Emphasize the keyword "AI" visually in the thumbnail with a subtle highlight or icon 
                            to strengthen the connection with the title.
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                    <p className="text-sm text-muted-foreground italic">
                      *Ensures that titles and visuals tell a consistent story.
                    </p>
                  </div>
                )}
              </TabsContent>
            </CardContent>
          </Tabs>
        </Card>

        {/* Footer */}
        <Card className="shadow-[var(--shadow-card)] border-border/50 bg-card/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg">About This Prototype</CardTitle>
            <CardDescription className="text-base leading-relaxed">
              This is a simplified prototype showing how internal AI creative tools can help generate 
              and evaluate titles, thumbnails, and packaging. Each module can be expanded into a full 
              MVP using Python APIs, OpenAI, and vision models.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
};

export default Index;
