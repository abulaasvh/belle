'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { registerSchema, type RegisterInput } from '@/lib/validators';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { Mail, Lock, User as UserIcon, ArrowRight, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import Image from 'next/image';

export default function RegisterPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<RegisterInput>({
        resolver: zodResolver(registerSchema),
    });

    const onSubmit = async (data: RegisterInput) => {
        setIsLoading(true);
        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            toast.success('Account created successfully!');
            router.push('/login');
        } catch (error) {
            toast.error('Failed to create account');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left side - Image */}
            <div className="hidden lg:block lg:w-1/2 relative bg-rose-50">
                <Image
                    src="https://images.unsplash.com/photo-1596462502278-27bf85033e5a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Register background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute top-12 left-12">
                    <Link href="/" className="flex items-center text-white">
                        <span className="text-3xl font-serif font-bold tracking-tight">Belle</span>
                        <span className="text-3xl font-serif font-light text-rose-500 ml-1">.</span>
                    </Link>
                </div>
                <div className="absolute bottom-12 left-12 right-12 text-white">
                    <div className="flex items-center gap-3 mb-4">
                        <ShieldCheck className="w-8 h-8 text-rose-400" />
                        <h3 className="text-xl font-medium">Earn Belle Rewards</h3>
                    </div>
                    <p className="text-lg text-white/90 max-w-md leading-relaxed">
                        Join the community to get free shipping, exclusive access to sales, and earn points on every purchase.
                    </p>
                </div>
            </div>

            {/* Right side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-16 bg-white overflow-y-auto">
                <div className="w-full max-w-md py-12 animate-fade-in">
                    <div className="mb-8 text-center lg:text-left">
                        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2">Create Account</h1>
                        <p className="text-gray-500">Join Belle to manage your orders and earn rewards.</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <Input
                            label="Full Name"
                            type="text"
                            placeholder="Jane Doe"
                            leftIcon={<UserIcon className="w-5 h-5" />}
                            error={errors.name?.message}
                            {...register('name')}
                        />

                        <Input
                            label="Email address"
                            type="email"
                            placeholder="you@example.com"
                            leftIcon={<Mail className="w-5 h-5" />}
                            error={errors.email?.message}
                            {...register('email')}
                        />

                        <Input
                            label="Password"
                            type="password"
                            placeholder="••••••••"
                            leftIcon={<Lock className="w-5 h-5" />}
                            error={errors.password?.message}
                            helperText="Must be at least 8 characters with numbers and symbols"
                            {...register('password')}
                        />

                        <Input
                            label="Confirm Password"
                            type="password"
                            placeholder="••••••••"
                            leftIcon={<Lock className="w-5 h-5" />}
                            error={errors.confirmPassword?.message}
                            {...register('confirmPassword')}
                        />

                        <Button
                            type="submit"
                            className="w-full h-12 text-base mt-2"
                            isLoading={isLoading}
                            rightIcon={!isLoading && <ArrowRight className="w-4 h-4 ml-2" />}
                        >
                            Create Account
                        </Button>
                    </form>

                    <p className="mt-6 text-xs text-gray-500 text-center">
                        By creating an account, you agree to our{' '}
                        <a href="#" className="underline">Terms of Service</a> and{' '}
                        <a href="#" className="underline">Privacy Policy</a>.
                    </p>

                    <div className="mt-8 text-center text-sm text-gray-600">
                        Already have an account?{' '}
                        <Link
                            href="/login"
                            className="font-semibold text-gray-900 hover:text-rose-500 transition-colors"
                        >
                            Log in instead
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
