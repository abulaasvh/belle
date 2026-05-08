'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginInput } from '@/lib/validators';
import { signIn } from 'next-auth/react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import Image from 'next/image';

export default function LoginPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginInput>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginInput) => {
        setIsLoading(true);
        try {
            // Intentionally passing through, API not wired yet, simulate success for UI demo
            toast.success('Welcome back to Belle!');
            router.push('/profile');
        } catch (error) {
            toast.error('Invalid credentials');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left side - Product Image */}
            <div className="hidden lg:block lg:w-1/2 relative bg-nude-50">
                <Image
                    src="https://images.unsplash.com/photo-1615397323626-6ec19b4b0e50?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Login background"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/10"></div>
                <div className="absolute bottom-12 left-12 right-12 text-white">
                    <blockquote className="text-2xl font-serif mb-4">
                        "Belle cosmetics transformed not just my skin, but my confidence. Clean beauty that actually performs."
                    </blockquote>
                    <p className="font-medium tracking-wider uppercase text-sm">— Sarah J., Verified Buyer</p>
                </div>
            </div>

            {/* Right side - Login Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-16 bg-white">
                <div className="w-full max-w-md animate-fade-in">
                    <div className="mb-10 text-center lg:text-left">
                        <h1 className="text-3xl font-serif font-bold text-gray-900 mb-2">Welcome Back</h1>
                        <p className="text-gray-500">Log in to your Belle account to view orders and manage your wishlist.</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                        <div className="space-y-5">
                            <Input
                                label="Email address"
                                type="email"
                                placeholder="you@example.com"
                                leftIcon={<Mail className="w-5 h-5" />}
                                error={errors.email?.message}
                                {...register('email')}
                            />

                            <div className="space-y-1">
                                <Input
                                    label="Password"
                                    type="password"
                                    placeholder="••••••••"
                                    leftIcon={<Lock className="w-5 h-5" />}
                                    error={errors.password?.message}
                                    {...register('password')}
                                />
                                <div className="flex justify-end">
                                    <Link
                                        href="/forgot-password"
                                        className="text-sm font-medium text-rose-500 hover:text-rose-600 transition-colors"
                                    >
                                        Forgot password?
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            className="w-full h-12 text-base mt-8"
                            isLoading={isLoading}
                            rightIcon={!isLoading && <ArrowRight className="w-4 h-4 ml-2" />}
                        >
                            Sign In
                        </Button>
                    </form>

                    <div className="mt-8 text-center text-sm text-gray-600">
                        Don't have an account?{' '}
                        <Link
                            href="/register"
                            className="font-semibold text-gray-900 hover:text-rose-500 transition-colors"
                        >
                            Create an account
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
