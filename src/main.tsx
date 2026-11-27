import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle,
  Checkbox, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
  Divider, Alert, AlertDescription, AlertTitle, Avatar, AvatarFallback, AvatarImage, Field, Skeleton, Spinner, Toaster, toast, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, RadioGroup, RadioGroupItem, Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue, Textarea, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, Input, Label, Progress, Separator, Switch, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, Tabs, TabsContent, TabsList, TabsTrigger,
} from "./index";
import { Scene } from "./Scene";
import { Kitchen } from "./Kitchen";

function Gallery() {
  const [name, setName] = useState("");
  const [hero, setHero] = useState("");
  const heroErr = hero.length > 0 && (hero.length < 3 || hero.length > 12) ? "Use 3 to 12 letters." : undefined;
  const [row, setRow] = useState("Healing potion");
  const invalid = name.length > 0 && name.length < 3;
  return (
    <main style={{ maxWidth: 900, margin: "var(--fui-space-6) auto", padding: "0 var(--fui-space-4)", display: "grid", gap: "var(--fui-space-4)" }}>
      <Scene />
      <Table>
        <TableHeader><TableRow><TableHead>Item</TableHead><TableHead>Type</TableHead><TableHead align="right">Qty</TableHead><TableHead align="right">Value</TableHead></TableRow></TableHeader>
        <TableBody>
          {[["Healing potion", "Consumable", 4, 25], ["Iron sword", "Weapon", 1, 120], ["Moon apple", "Quest", 7, 0], ["Old map", "Misc", 1, 15]].map(([n, t, q, v]) => (
            <TableRow key={n} data-state={row === n ? "selected" : undefined} onClick={() => setRow(String(n))} style={{ cursor: "pointer" }}>
              <TableCell>{n}</TableCell><TableCell>{t}</TableCell><TableCell align="right">{q}</TableCell><TableCell align="right">{v} g</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--fui-space-4)" }}>
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>Update your account details.</CardDescription>
            <CardAction><Badge variant="secondary">Pro</Badge></CardAction>
          </CardHeader>
          <CardContent>
            <div style={{ display: "grid", gap: "var(--fui-space-2)" }}>
              <Label htmlFor="name">Display name</Label>
              <Input id="name" placeholder="Jane Doe" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={invalid} />
              {invalid && <span style={{ color: "var(--fui-danger)" }}>At least 3 characters.</span>}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--fui-space-2)" }}><Checkbox id="news" defaultChecked /><Label htmlFor="news">Email me product news</Label></div>
            <div style={{ display: "flex", alignItems: "center", gap: "var(--fui-space-2)" }}><Switch id="dark" defaultChecked /><Label htmlFor="dark">Dark mode</Label></div>
          </CardContent>
          <CardFooter><Button>Save</Button><Button variant="outline">Cancel</Button></CardFooter>
        </Card>

        <Card shape={24}>
          <CardHeader><CardTitle>Usage</CardTitle><CardDescription>Current billing period.</CardDescription></CardHeader>
          <CardContent>
            <Label>Storage (72%)</Label><Progress value={72} />
            <Label>API quota (94%)</Label><Progress value={94} variant="danger" />
            <Separator />
            <Tabs defaultValue="a">
              <TabsList><TabsTrigger value="a">Overview</TabsTrigger><TabsTrigger value="b">Billing</TabsTrigger><TabsTrigger value="c" disabled>Audit</TabsTrigger></TabsList>
              <TabsContent value="a">Everything looks healthy.</TabsContent>
              <TabsContent value="b">Next invoice on 1 December.</TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter>
            <Dialog>
              <DialogTrigger asChild><Button variant="destructive">Delete account</Button></DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Delete account?</DialogTitle>
                  <DialogDescription>This cannot be undone. All data will be removed.</DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                  <DialogClose asChild><Button variant="destructive">Delete</Button></DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardFooter>
        </Card>
      </div>
      <Card shape={14}>
        <CardHeader><CardTitle>Preferences</CardTitle><CardDescription>Select, textarea, radios, tooltip and a dropdown.</CardDescription></CardHeader>
        <CardContent>
          <div style={{ display: "grid", gap: "var(--fui-space-2)" }}>
            <Label>Class</Label>
            <Select defaultValue="mage">
              <SelectTrigger><SelectValue placeholder="Pick a class" /></SelectTrigger>
              <SelectContent><SelectItem value="warrior">Warrior</SelectItem><SelectItem value="mage">Mage</SelectItem><SelectItem value="rogue">Rogue</SelectItem></SelectContent>
            </Select>
          </div>
          <div style={{ display: "grid", gap: "var(--fui-space-2)" }}><Label>Backstory</Label><Textarea placeholder="Tell us who you are..." /></div>
          <RadioGroup defaultValue="normal">
            {["easy", "normal", "hard"].map((d) => (
              <div key={d} style={{ display: "flex", alignItems: "center", gap: "var(--fui-space-2)" }}><RadioGroupItem value={d} id={"d-" + d} /><Label htmlFor={"d-" + d}>{d}</Label></div>
            ))}
          </RadioGroup>
        </CardContent>
        <CardFooter>
          <TooltipProvider><Tooltip><TooltipTrigger asChild><Button>Hover me</Button></TooltipTrigger><TooltipContent>A small hint</TooltipContent></Tooltip></TooltipProvider>
          <DropdownMenu>
            <DropdownMenuTrigger asChild><Button variant="outline">Actions</Button></DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuLabel>Character</DropdownMenuLabel><DropdownMenuItem>Rename</DropdownMenuItem><DropdownMenuItem>Duplicate</DropdownMenuItem>
              <DropdownMenuSeparator /><DropdownMenuCheckboxItem checked>Favourite</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardFooter>
      </Card>
      <Card shape={14}>
        <CardHeader><CardTitle>Feedback</CardTitle><CardDescription>Alert, avatars, loading states, a validated field and toasts.</CardDescription></CardHeader>
        <CardContent>
          <Alert variant="accent"><AlertTitle>Quest updated</AlertTitle><AlertDescription>Your journal has a new entry.</AlertDescription></Alert>
          <div style={{ display: "flex", gap: "var(--fui-space-2)", alignItems: "center" }}>
            <Avatar size="sm"><AvatarImage src="/missing.png" alt="" /><AvatarFallback>AB</AvatarFallback></Avatar>
            <Avatar><AvatarFallback>JD</AvatarFallback></Avatar>
            <Avatar size="lg"><AvatarFallback>XL</AvatarFallback></Avatar>
            <Spinner /><span style={{ color: "var(--fui-muted)" }}>Loading</span>
          </div>
          <div style={{ display: "grid", gap: "var(--fui-space-2)" }}><Skeleton style={{ width: "70%" }} /><Skeleton style={{ width: "45%" }} /></div>
          <Field label="Hero name" description="3 to 12 letters" error={heroErr}>{(p) => <Input {...p} value={hero} onChange={(e) => setHero(e.target.value)} placeholder="Aldric" />}</Field>
        </CardContent>
        <CardFooter>
          <Button onClick={() => (heroErr ? toast({ title: "Fix the name", description: heroErr, variant: "destructive" }) : toast({ title: "Saved", description: "Hero " + hero + " created.", variant: "accent" }))}>Save hero</Button>
          <Button variant="outline" onClick={() => toast({ title: "Heads up", description: "A neutral notification." })}>Neutral toast</Button>
        </CardFooter>
      </Card>
      <Toaster />
      <Divider variant={0} />
    </main>
  );
}
const only = new URLSearchParams(location.search).has("scene");
createRoot(document.getElementById("root")!).render(<StrictMode>{location.search.includes("kitchen") ? <Kitchen /> : only ? <Scene /> : <Gallery />}</StrictMode>);
