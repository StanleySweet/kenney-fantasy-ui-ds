import { useEffect } from "react";
import {
  Badge, Button, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Checkbox,
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, Input, Label, Menu, MenuItem,
  Progress, Alert, AlertDescription, AlertTitle, Avatar, AvatarFallback, AvatarImage, Field, Icon, Inventory, ItemSlot, LocationBanner, QuestCard, Skeleton, Spinner, Toaster, toast, DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger, RadioGroup, RadioGroupItem, Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue, Textarea, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger, Switch, Table, TableBody, TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow, Tabs, TabsContent, TabsList, TabsTrigger,
} from "./index";

const variants = ["default", "secondary", "outline", "destructive", "ghost", "link"] as const;
const sizes = ["xs", "sm", "default", "lg", "icon", "icon-sm"] as const;

/** Every variant x size of every component, for visual review and the size audit (?kitchen). */
export function Kitchen() {
  useEffect(() => { toast({ title: "Saved", description: "Toast in the kitchen.", duration: 1e9 }); }, []);
  return (
    <div style={{ padding: "var(--fui-space-6)", display: "grid", gap: "var(--fui-space-4)", maxWidth: 900 }}>
      {variants.map((v) => (
        <div key={v} style={{ display: "flex", gap: "var(--fui-space-2)", alignItems: "center" }}>
          {sizes.map((s) => <Button key={s} variant={v} size={s}>{s.startsWith("icon") ? "×" : "Label"}</Button>)}
        </div>
      ))}
      <div style={{ display: "flex", gap: "var(--fui-space-2)", alignItems: "center" }}>
        <Input placeholder="Input" /><Button>Beside input</Button>
        {(["default", "secondary", "destructive", "outline"] as const).map((v) => <Badge key={v} variant={v}>{v}</Badge>)}
      </div>
      <Tabs defaultValue="a"><TabsList><TabsTrigger value="a">One</TabsTrigger><TabsTrigger value="b">Two</TabsTrigger></TabsList><TabsContent value="a">Content</TabsContent></Tabs>
      <div style={{ display: "flex", gap: "var(--fui-space-2)", alignItems: "center" }}><Checkbox defaultChecked /><Label>Check</Label><Switch defaultChecked /><Label>Switch</Label></div>
      <Progress value={60} />
      <Select defaultValue="a" defaultOpen>
        <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
        <SelectContent><SelectGroup><SelectLabel>Group</SelectLabel><SelectItem value="a">Alpha</SelectItem><SelectItem value="b">Beta</SelectItem></SelectGroup><SelectSeparator /><SelectItem value="c" disabled>Gamma</SelectItem></SelectContent>
      </Select>
      <Textarea placeholder="Textarea" />
      <RadioGroup defaultValue="a">
        <div style={{ display: "flex", alignItems: "center", gap: "var(--fui-space-2)" }}><RadioGroupItem value="a" id="ra" /><Label htmlFor="ra">Option A</Label></div>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--fui-space-2)" }}><RadioGroupItem value="b" id="rb" /><Label htmlFor="rb">Option B</Label></div>
      </RadioGroup>
      <div style={{ display: "flex", gap: "var(--fui-space-2)", alignItems: "center" }}>
        <TooltipProvider><Tooltip open><TooltipTrigger asChild><Button variant="outline">Tooltip</Button></TooltipTrigger><TooltipContent>Tip</TooltipContent></Tooltip></TooltipProvider>
        <DropdownMenu open modal={false}><DropdownMenuTrigger asChild><Button variant="outline">Dropdown</Button></DropdownMenuTrigger>
          <DropdownMenuContent><DropdownMenuLabel>Label</DropdownMenuLabel><DropdownMenuItem>One</DropdownMenuItem><DropdownMenuSeparator /><DropdownMenuCheckboxItem checked>Two</DropdownMenuCheckboxItem></DropdownMenuContent></DropdownMenu>
      </div>
      <Table><TableCaption>Caption</TableCaption><TableHeader><TableRow><TableHead>Item</TableHead><TableHead align="right">Qty</TableHead></TableRow></TableHeader>
        <TableBody><TableRow><TableCell>Sword</TableCell><TableCell align="right">3</TableCell></TableRow><TableRow data-state="selected"><TableCell>Book</TableCell><TableCell align="right">0</TableCell></TableRow></TableBody>
        <TableFooter><TableRow><TableCell>Total</TableCell><TableCell align="right">3</TableCell></TableRow></TableFooter></Table>
      <Menu value="a" onValueChange={() => {}}><MenuItem value="a">Item</MenuItem><MenuItem value="b">Item</MenuItem></Menu>
      <Card><CardHeader><CardTitle>Title</CardTitle><CardDescription>Description</CardDescription><CardAction><Badge>A</Badge></CardAction></CardHeader>
        <CardContent>Body</CardContent><CardFooter><Button>Ok</Button><Button variant="outline">Cancel</Button></CardFooter></Card>
      <Alert><AlertTitle>Heads up</AlertTitle><AlertDescription>Something worth knowing.</AlertDescription></Alert>
      <Alert variant="destructive"><AlertTitle>Failed</AlertTitle><AlertDescription>Could not save.</AlertDescription></Alert>
      <div style={{ display: "flex", gap: "var(--fui-space-2)", alignItems: "center" }}>
        <Avatar size="sm"><AvatarFallback>SM</AvatarFallback></Avatar><Avatar><AvatarFallback>MD</AvatarFallback></Avatar><Avatar size="lg"><AvatarFallback>LG</AvatarFallback></Avatar>
        <Spinner size="sm" /><Spinner /><Spinner size="lg" />
      </div>
      <div style={{ display: "grid", gap: "var(--fui-space-2)" }}><Skeleton style={{ width: "60%" }} /><Skeleton style={{ width: "40%" }} /></div>
      <Field label="Name" description="Shown on your profile" error="Required">{(p) => <Input {...p} />}</Field>
      <QuestCard title="Quest" action={<Button>Accept</Button>}>Gather moon apples in the orchard.</QuestCard>
      <Inventory title="Inventory"><ItemSlot selected count={1}><Icon name="sword" /></ItemSlot><ItemSlot count={0}><Icon name="book" /></ItemSlot></Inventory>
      <LocationBanner eyebrow="Location discovered" title="Mystic Vale" />
      <Toaster />
      <Dialog open modal={false}><DialogContent showCloseButton style={{ top: "auto", bottom: 20, transform: "translateX(-50%)" }}>
        <DialogHeader><DialogTitle>Dialog</DialogTitle><DialogDescription>Text</DialogDescription></DialogHeader>
        <DialogFooter><Button variant="outline">Cancel</Button><Button>Ok</Button></DialogFooter></DialogContent></Dialog>
    </div>
  );
}
