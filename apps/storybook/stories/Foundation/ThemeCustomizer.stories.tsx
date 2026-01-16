import * as React from "react";
import type { Meta, StoryObj } from '@storybook/react-vite';
import ThemeCustomizer from '@c4/internal/customizer';
import { SettingsProvider } from '@c4/internal';
import { Input } from '@c4/reactui/components/ui/Input';
import { Button } from '@c4/reactui/components/ui/Button';
import { Label } from '@c4/reactui/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@c4/reactui/components/ui/card';
import { Checkbox } from '@c4/reactui/components/ui/checkbox';
import { Badge } from '@c4/reactui/components/ui/badge';
import { Separator } from '@c4/reactui/components/ui/separator';
import { LockIcon,  CreditCardIcon, CalendarIcon } from "@c4/shad-icons";


const meta: Meta<typeof ThemeCustomizer> = {
    title: 'Foundation/ThemeCustomizer',
    decorators: [
        (Story) => {
            return <SettingsProvider settingsCookie={{ mode: 'light' }} mode='light'>
                <Story />
            </SettingsProvider>

        }
    ],
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: `
The ThemeCustomizer component provides a comprehensive interface for real-time theme customization. 
It includes a guided tour and a side panel with controls for colors, typography, shadows, and more.

## Features
- **Interactive Tour**: First-time users get a guided introduction to the theme customizer
- **Real-time Preview**: See changes instantly as you adjust theme variables
- **Export Options**: Generate CSS variables or import statements for your theme
- **Preset Themes**: Choose from predefined theme combinations
- **Advanced Controls**: Fine-tune colors, typography, spacing, shadows, and borders

## Usage
Click the palette button to open the theme customizer. The tour will automatically start for new users.
        `
            }
        },
        // Visual testing configuration
        visualTest: {
            disable: false,
            viewport: {
                width: 1280,
                height: 720,
            },
            threshold: 0.02, // Allow 2% visual difference due to dynamic content
        },
    },
    tags: ['autodocs'],
    argTypes: {},

};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    parameters: {
        docs: {
            description: {
                story: `
The default ThemeCustomizer with all features enabled. 

**Try it out:**
1. Click the palette button to open the customizer
2. If it's your first time, you'll see a guided tour
3. Experiment with different colors, fonts, and settings
4. Watch how the demo content changes in real-time
5. Use the export options to get the CSS for your customizations
        `
            }
        }
    },
    render: () => {
        localStorage.setItem('theme-customizer-tour-completed', 'true');
        return <ThemeCustomizer />
    }
};


// Registration Form with Validation
export const RegistrationForm: Story = {
    parameters: {
        docs: {
            description: {
                story: `
A registration form with validation states demonstrating error handling and conditional styling.
        `
            }
        }
    },
    render: () => {
        const [formData, setFormData] = React.useState({
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
            agreeToTerms: false,
        });
        const [errors, setErrors] = React.useState<Record<string, string>>({});

        const validateForm = () => {
            const newErrors: Record<string, string> = {};
            
            if (formData.username.length < 3) {
                newErrors.username = "Username must be at least 3 characters";
            }
            
            if (!formData.email.includes("@")) {
                newErrors.email = "Please enter a valid email";
            }
            
            if (formData.password.length < 8) {
                newErrors.password = "Password must be at least 8 characters";
            }
            
            if (formData.password !== formData.confirmPassword) {
                newErrors.confirmPassword = "Passwords do not match";
            }
            
            if (!formData.agreeToTerms) {
                newErrors.terms = "You must agree to the terms";
            }
            
            setErrors(newErrors);
            return Object.keys(newErrors).length === 0;
        };

        const handleSubmit = (e: React.FormEvent) => {
            e.preventDefault();
            if (validateForm()) {
                console.log("Form submitted:", formData);
            }
        };

        return (
            <div className="sb-unstyled bg-background text-foreground p-6 rounded-xl">
            <Card className="w-full max-w-lg border-border bg-card">
                <CardHeader className="space-y-1">
                    <CardTitle className="text-2xl font-bold tracking-tight text-foreground">Create an account</CardTitle>
                    <CardDescription className="text-muted-foreground">Enter your details to get started</CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Username */}
                        <div className="space-y-2">
                            <Label htmlFor="username" className="flex items-center gap-2 text-foreground">
                                Username <Badge variant="secondary" className="text-xs">Required</Badge>
                            </Label>
                            <Input
                                id="username"
                                placeholder="johndoe"
                                value={formData.username}
                                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                aria-invalid={!!errors.username}
                                className={errors.username ? "border-destructive" : ""}
                            />
                            {errors.username && (
                                <p className="text-xs text-destructive flex items-center gap-1">
                                    <span className="inline-block size-1 rounded-full bg-destructive" />
                                    {errors.username}
                                </p>
                            )}
                        </div>

                        {/* Email */}
                        <div className="space-y-2">
                            <Label htmlFor="reg-email" className="flex items-center gap-2 text-foreground">
                                Email <Badge variant="secondary" className="text-xs">Required</Badge>
                            </Label>
                            <Input
                                id="reg-email"
                                type="email"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                aria-invalid={!!errors.email}
                                className={errors.email ? "border-destructive" : ""}
                            />
                            {errors.email && (
                                <p className="text-xs text-destructive flex items-center gap-1">
                                    <span className="inline-block size-1 rounded-full bg-destructive" />
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password Fields in Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-foreground">Password</Label>
                                <div className="relative">
                                    <LockIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        className="pl-10"
                                        aria-invalid={!!errors.password}
                                    />
                                </div>
                                {errors.password && (
                                    <p className="text-xs text-destructive">{errors.password}</p>
                                )}
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="confirm-password" className="text-foreground">Confirm</Label>
                                <Input
                                    id="confirm-password"
                                    type="password"
                                    placeholder="••••••••"
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    aria-invalid={!!errors.confirmPassword}
                                />
                                {errors.confirmPassword && (
                                    <p className="text-xs text-destructive">{errors.confirmPassword}</p>
                                )}
                            </div>
                        </div>

                        {/* Terms Checkbox */}
                        <div className="flex items-start space-x-3 pt-2">
                            <Checkbox
                                id="terms"
                                checked={formData.agreeToTerms}
                                onCheckedChange={(checked) => 
                                    setFormData({ ...formData, agreeToTerms: checked as boolean })
                                }
                            />
                            <div className="space-y-1">
                                <Label 
                                    htmlFor="terms" 
                                    className="text-sm font-normal leading-none cursor-pointer text-foreground"
                                >
                                    I agree to the{" "}
                                    <a href="#" className="text-primary underline hover:no-underline">
                                        terms and conditions
                                    </a>
                                </Label>
                                {errors.terms && (
                                    <p className="text-xs text-destructive">{errors.terms}</p>
                                )}
                            </div>
                        </div>

                        <Button type="submit" className="w-full mt-6">
                            Create Account
                        </Button>

                        <p className="text-center text-sm text-muted-foreground mt-4">
                            Already have an account?{" "}
                            <a href="#" className="text-primary hover:underline font-medium">
                                Sign in
                            </a>
                        </p>
                    </form>
                </CardContent>
            </Card>
            </div>
        );
    },
};

// Payment Form
export const PaymentDetailsForm: Story = {
    parameters: {
        docs: {
            description: {
                story: `
A payment form with card details and billing information.
        `
            }
        }
    },
    render: () => {
        const [paymentData, setPaymentData] = React.useState({
            cardNumber: "",
            cardName: "",
            expiryDate: "",
            cvv: "",
            saveCard: false,
            billingAddress: false,
        });

        return (
            <div className="sb-unstyled bg-background text-foreground p-6 rounded-xl">
            <Card className="w-full max-w-lg border-border bg-card">
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <div>
                            <CardTitle className="text-2xl text-foreground">Payment Details</CardTitle>
                            <CardDescription className="mt-1.5 text-muted-foreground">
                                Complete your purchase securely
                            </CardDescription>
                        </div>
                        <div className="flex gap-1">
                            <div className="size-8 rounded bg-muted flex items-center justify-center text-xs font-bold">
                                💳
                            </div>
                            <div className="size-8 rounded bg-muted flex items-center justify-center text-xs font-bold">
                                🔒
                            </div>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <form className="space-y-6">
                        {/* Order Summary */}
                        <div className="rounded-lg bg-muted p-4 space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Subtotal</span>
                                <span className="font-medium text-foreground">$99.00</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-muted-foreground">Tax</span>
                                <span className="font-medium text-foreground">$9.90</span>
                            </div>
                            <Separator className="my-2" />
                            <div className="flex justify-between">
                                <span className="font-semibold text-foreground">Total</span>
                                <span className="text-lg font-bold text-foreground">$108.90</span>
                            </div>
                        </div>

                        {/* Card Number */}
                        <div className="space-y-2">
                            <Label htmlFor="cardNumber" className="flex items-center gap-2 text-foreground">
                                Card Number
                                <Badge variant="secondary" className="text-xs">Required</Badge>
                            </Label>
                            <div className="relative">
                                <CreditCardIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                                <Input
                                    id="cardNumber"
                                    placeholder="1234 5678 9012 3456"
                                    value={paymentData.cardNumber}
                                    onChange={(e) => setPaymentData({ ...paymentData, cardNumber: e.target.value })}
                                    className="pl-10 font-mono"
                                    maxLength={19}
                                />
                            </div>
                        </div>

                        {/* Cardholder Name */}
                        <div className="space-y-2">
                            <Label htmlFor="cardName" className="text-foreground">Cardholder Name</Label>
                            <Input
                                id="cardName"
                                placeholder="John Doe"
                                value={paymentData.cardName}
                                onChange={(e) => setPaymentData({ ...paymentData, cardName: e.target.value })}
                                className="uppercase placeholder:normal-case"
                            />
                        </div>

                        {/* Expiry and CVV */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="expiryDate" className="text-foreground">Expiry Date</Label>
                                <div className="relative">
                                    <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                                    <Input
                                        id="expiryDate"
                                        placeholder="MM/YY"
                                        value={paymentData.expiryDate}
                                        onChange={(e) => setPaymentData({ ...paymentData, expiryDate: e.target.value })}
                                        className="pl-10 font-mono"
                                        maxLength={5}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="cvv" className="text-foreground">CVV</Label>
                                <Input
                                    id="cvv"
                                    type="password"
                                    placeholder="123"
                                    value={paymentData.cvv}
                                    onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value })}
                                    className="font-mono"
                                    maxLength={4}
                                />
                            </div>
                        </div>

                        {/* Checkboxes */}
                        <div className="space-y-3 pt-2">
                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="saveCard"
                                    checked={paymentData.saveCard}
                                    onCheckedChange={(checked) => 
                                        setPaymentData({ ...paymentData, saveCard: checked as boolean })
                                    }
                                />
                                <Label htmlFor="saveCard" className="text-sm font-normal cursor-pointer text-foreground">
                                    Save this card for future purchases
                                </Label>
                            </div>

                            <div className="flex items-center space-x-2">
                                <Checkbox
                                    id="billingAddress"
                                    checked={paymentData.billingAddress}
                                    onCheckedChange={(checked) => 
                                        setPaymentData({ ...paymentData, billingAddress: checked as boolean })
                                    }
                                />
                                <Label htmlFor="billingAddress" className="text-sm font-normal cursor-pointer text-foreground">
                                    Billing address same as shipping
                                </Label>
                            </div>
                        </div>

                        {/* Security Notice */}
                        <div className="flex items-start gap-3 rounded-lg bg-info/10 p-3 border border-info/20">
                            <div className="size-5 rounded-full bg-info/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-info text-xs">🔒</span>
                            </div>
                            <p className="text-xs text-muted-foreground">
                                Your payment information is encrypted and secure. We never store your full card details.
                            </p>
                        </div>
                    </form>
                </CardContent>
                <CardFooter className="flex flex-col gap-3 border-t border-border pt-6">
                    <Button className="w-full" size="lg">
                        Complete Purchase - $108.90
                    </Button>
                    <p className="text-xs text-center text-muted-foreground">
                        By completing this purchase, you agree to our{" "}
                        <a href="#" className="text-primary hover:underline">terms of service</a>
                    </p>
                </CardFooter>
            </Card>
            </div>
        );
    },
};


