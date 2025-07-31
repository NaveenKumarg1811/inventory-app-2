import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import Image from 'next/image'

export default function AdminSettingsPage() {
  return (
    <div className="flex flex-col gap-4">
        <h1 className="text-lg font-semibold md:text-2xl font-headline">Settings</h1>
        <Card>
            <CardHeader>
            <CardTitle>Customer Portal Branding</CardTitle>
            <CardDescription>
                Customize the look and feel of your customer-facing store.
            </CardDescription>
            </CardHeader>
            <CardContent className="space-y-8">
            <div className="grid gap-4 md:grid-cols-2 items-start">
                <div className="space-y-2">
                    <Label htmlFor="logo">Logo Upload</Label>
                    <Input id="logo" type="file" />
                    <p className="text-xs text-muted-foreground">Recommended size: 200x50px, PNG format.</p>
                </div>
                <div className="space-y-2">
                    <Label>Logo Preview</Label>
                    <div className="flex items-center justify-center p-4 border rounded-md h-[78px] bg-secondary">
                        <Image src="https://placehold.co/160x40.png" data-ai-hint="logo" alt="Logo Preview" width={160} height={40} />
                    </div>
                </div>
            </div>
            
            <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                    <Label htmlFor="primary-color">Primary Color</Label>
                    <div className="flex items-center gap-2">
                        <Input id="primary-color" defaultValue="#87CEEB" />
                        <div className="w-8 h-8 rounded-full border" style={{ backgroundColor: '#87CEEB' }} />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="secondary-color">Background Color</Label>
                     <div className="flex items-center gap-2">
                        <Input id="secondary-color" defaultValue="#F0F8FF" />
                        <div className="w-8 h-8 rounded-full border" style={{ backgroundColor: '#F0F8FF' }} />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="accent-color">Accent Color</Label>
                     <div className="flex items-center gap-2">
                        <Input id="accent-color" defaultValue="#FADA5E" />
                        <div className="w-8 h-8 rounded-full border" style={{ backgroundColor: '#FADA5E' }} />
                    </div>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                 <div className="space-y-2">
                    <Label htmlFor="font-family">Font Family</Label>
                    <Select defaultValue="poppins-ptsans">
                        <SelectTrigger>
                        <SelectValue placeholder="Select a font pair" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="poppins-ptsans">Poppins & PT Sans</SelectItem>
                            <SelectItem value="roboto-opensans">Roboto & Open Sans</SelectItem>
                            <SelectItem value="lato-montserrat">Lato & Montserrat</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="space-y-2">
                <Label htmlFor="custom-html">Custom HTML Block for Dashboard</Label>
                <Textarea id="custom-html" placeholder="<p>Welcome to our store! Enjoy <b>free shipping</b> on orders over $50.</p>" rows={5} />
                <p className="text-xs text-muted-foreground">
                    This HTML will be displayed on the customer dashboard. Use with caution.
                </p>
            </div>

            <div className="flex justify-end">
                <Button>Save Settings</Button>
            </div>
            </CardContent>
        </Card>
    </div>
  )
}
