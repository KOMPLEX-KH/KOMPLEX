'use client';

import { Mark } from "@/components/common/Logo";
import { Fragment, useState } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import Link from 'next/link';
import { signInWithEmailAndPassword, signInWithPopup, createUserWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { auth, googleProvider, microsoftProvider, githubProvider } from '@/configs/firebase';
import { authService, uploadService } from '@/services/index';
import {
    validateLoginForm,
    validateSignupForm,
} from '@core-utils/validator';
import LogIn from '@/components/pages/auth/LogIn';
import SignUp from '@/components/pages/auth/SignUp';
import Header from '@/components/common/Header';

type ProviderKey = 'google' | 'github' | 'microsoft';

interface AuthModalProps {
    open: boolean;
    onClose: () => void;
}

const socialPlatforms: Array<{ name: string; provider: ProviderKey; icon: React.ReactNode }> = [
    {
        name: 'Google',
        provider: 'google',
        icon: (
            <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
        )
    },
    {
        name: 'Microsoft',
        provider: 'microsoft',
        icon: (
            <svg className="w-5 h-5" viewBox="0 0 23 23" fill="#00A4EF">
                <path d="M0 0h11v11H0zm12 0h11v11H12zM0 12h11v11H0zm12 0h11v11H12z" />
            </svg>
        )
    },
    {
        name: 'GitHub',
        provider: 'github',
        icon: (
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M12 .5C5.73.5.99 5.24.99 11.5c0 4.85 3.14 8.96 7.49 10.41.55.1.75-.24.75-.52 0-.26-.01-.95-.02-1.87-3.05.66-3.7-1.47-3.7-1.47-.5-1.27-1.22-1.61-1.22-1.61-.99-.68.08-.66.08-.66 1.1.08 1.68 1.12 1.68 1.12.98 1.67 2.56 1.19 3.19.9.1-.71.38-1.19.69-1.46-2.44-.28-5.01-1.22-5.01-5.43 0-1.2.43-2.17 1.12-2.93-.11-.28-.49-1.41.11-2.94 0 0 .93-.3 3.05 1.12.88-.25 1.82-.38 2.76-.39.94.01 1.88.14 2.76.39 2.12-1.42 3.05-1.12 3.05-1.12.6 1.53.22 2.66.11 2.94.69.76 1.12 1.73 1.12 2.93 0 4.22-2.57 5.14-5.02 5.42.39.34.73 1.02.73 2.06 0 1.49-.01 2.69-.01 3.05 0 .29.2.63.76.52 4.34-1.45 7.48-5.56 7.48-10.41C23.01 5.24 18.27.5 12 .5z" clipRule="evenodd" />
            </svg>
        )
    },
];

export default function AuthModal({ open, onClose }: AuthModalProps) {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
    const [isForgotPassword, setIsForgotPassword] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);

    // Login form state
    const [loginIdentifier, setLoginIdentifier] = useState('');
    const [loginPassword, setLoginPassword] = useState('');


    // otp state
    const [isOtpView, setIsOtpView] = useState(false); // inline OTP in signup
    const [otpCode, setOtpCode] = useState('');
    const [otpEmail, setOtpEmail] = useState('');
    const [otpExpiresIn, setOtpExpiresIn] = useState(90);





    // Signup form state
    const [signupData, setSignupData] = useState({
        username: '',
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        dateOfBirth: '',
        phone: '',
        profileImage: null as File | null
    });

    const isLoginValid = () => validateLoginForm(loginIdentifier, loginPassword);
    const isSignupValid = () => validateSignupForm(signupData);

    const closeAndReset = () => {
        setIsSubmitting(false);
        setFormError(null);
        setIsOtpView(false);
        setOtpCode('');
        setOtpEmail('');
        setOtpExpiresIn(90);
        setIsForgotPassword(false);
        onClose();
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isLoginValid()) return;

        setFormError(null);
        setIsSubmitting(true);

        try {
            const result = await signInWithEmailAndPassword(auth, loginIdentifier, loginPassword);
            await result.user.getIdToken(true);
            const userData = await authService.getCurrentUser();
            localStorage.setItem('user', JSON.stringify(userData.data));
            closeAndReset();
            router.push('/');
        } catch (error: unknown) {
            const message = 'មានបញ្ហាក្នុងការចូល';
            setFormError(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!isSignupValid()) return;

        setFormError(null);
        setIsSubmitting(true);

        try {
            // only send otp with email
            const res = await authService.sendSignupOtp(signupData.email);
            setOtpExpiresIn(res.data.expiresIn);
            setOtpEmail(signupData.email);
            setIsOtpView(true);
            let imageKey = '';
            if (signupData.profileImage) {
                try {
                    imageKey = await uploadService.uploadFile(signupData.profileImage);
                } catch (uploadErr) {
                    console.error('Upload error:', uploadErr);
                    setFormError('បញ្ហាក្នុងការបង្ហោះរូបភាព');
                    setIsSubmitting(false);
                    return;
                }
            }

            const result = await createUserWithEmailAndPassword(auth, signupData.email, signupData.password);
            // Get Firebase token to ensure authentication is ready
            await result.user.getIdToken(true);
            const otpResult = await authService.verifySignupOtp({ email: signupData.email, otp: otpCode });
            const userData = await authService.signup({
                email: signupData.email,
                username: signupData.username,
                uid: result.user.uid,
                firstName: signupData.firstName,
                lastName: signupData.lastName,
                dateOfBirth: signupData.dateOfBirth,
                phone: signupData.phone,
                profileImageKey: imageKey,
                verificationToken: otpResult.data.verificationToken,
            });

            localStorage.setItem('user', JSON.stringify(userData.data));
            closeAndReset();
            router.push('/');
        } catch (error: unknown) {
            console.error('Signup error:', error);
            setFormError('មានបញ្ហាក្នុងការចុះឈ្មោះ។ សូមព្យាយាមម្តងទៀត។');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleSocialLogin = async (providerKey: ProviderKey) => {
        setFormError(null);
        setIsSubmitting(true);
        try {
            const provider = providerKey === 'google' ? googleProvider : providerKey === 'github' ? githubProvider : microsoftProvider;
            const result = await signInWithPopup(auth, provider);
            const userData = await authService.socialLogin({
                provider: providerKey,
                email: result.user.email || '',
                username: result.user.displayName || '',
                uid: result.user.uid,
                firstName: result.user.displayName?.split(' ')[0] || '',
                lastName: result.user.displayName?.split(' ').slice(1).join(' ') || '',
                dateOfBirth: null,
                phone: '',
                profileImage: result.user.photoURL,
                profileImageKey: null,
            });

            localStorage.setItem('user', JSON.stringify(userData.data));
            closeAndReset();
            router.push('/');
        } catch (error: unknown) {
            console.error('Social login error:', error);
            setFormError('មានបញ្ហាក្នុងការចូលដោយប្រើគណនីសង្គម។ សូមព្យាយាមម្តងទៀត។');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleProfileImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setSignupData(prev => ({ ...prev, profileImage: file }));
        }
    };


    const handleVerifyOtp = async () => {

        if (otpCode.length !== 6) return;
        setIsSubmitting(true);
        setFormError(null);
        try {
            // verify OTP with backend
            const otpResult = await authService.verifySignupOtp({ email: otpEmail, otp: otpCode });

            //create user firebase account after verify successfully
            const firebaseResult = await createUserWithEmailAndPassword(auth, otpEmail, signupData.password);
            // Get Firebase token to ensure authentication is ready
            await firebaseResult.user.getIdToken(true);

            let imageKey = null;
            if (signupData.profileImage) {
                try {
                    imageKey = await uploadService.uploadFile(signupData.profileImage);
                } catch (uploadErr) {
                    console.error('Upload error:', uploadErr);
                    setFormError('បញ្ហាក្នុងការបង្ហោះរូបភាព');
                    setIsSubmitting(false);
                    return;
                }
            }

            // Generate username from firstName and lastName
            const generatedUsername = `${signupData.firstName.toLowerCase().trim()}${signupData.lastName.toLowerCase().trim()}${Date.now()}`.replace(/\s/g, '');

            // Final payload stored in DB after OTP verification
            const finalPayload = {
                email: signupData.email,
                username: generatedUsername,
                uid: firebaseResult.user.uid,
                firstName: signupData.firstName,
                lastName: signupData.lastName,
                dateOfBirth: signupData.dateOfBirth || '',
                phone: signupData.phone || '',
                profileImageKey: imageKey,
                verificationToken: otpResult.data.verificationToken,
            };

            const result = await authService.signup(finalPayload);
            localStorage.setItem('user', JSON.stringify(result.data));


            setIsOtpView(false);
            closeAndReset();
            router.push('/');

        } catch (error: unknown) {
            console.error('OTP verification error:', error);
            const status = (error as any)?.response?.status;
            if (status === 429) {
                setFormError('អ្នកបានព្យាយាមលេីសកំណត់។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។');
            } else {
                setFormError('ការផ្ទៀងផ្ទាត់ OTP បានបរាជ័យ។ សូមព្យាយាមម្តងទៀត។');
            }
        } finally {
            setIsSubmitting(false);
        }
    }

    const onResendOtp = async () => {
        setFormError(null);
        try {
            const res = await authService.sendSignupOtp(otpEmail);
            setOtpExpiresIn(res.data.expiresIn);
            setFormError('OTP បានផ្ញើម្តងទៀតទៅអ៊ីមែលរបស់អ្នក។');
        } catch (error: unknown) {
            console.error('Resend OTP error:', error);
            const status = (error as any)?.response?.status;
            if (status === 429) {
                setFormError('អ្នកបានព្យាយាមលេីសកំណត់។ សូមព្យាយាមម្តងទៀតនៅពេលក្រោយ។');
            } else {
                setFormError('បញ្ហាក្នុងការផ្ញើ OTP ម្តងទៀត។ សូមព្យាយាមម្តងទៀត។');
            }
        }
    }

    return (
        <Transition.Root show={open} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={() => { onClose() }}>
                {/* Backdrop */}
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-200"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-150"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black/20 dark:bg-zinc-900/20 backdrop-blur-[6px]" />
                </Transition.Child>
                <Header></Header>

                {/* Centered panel */}
                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center py-20">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-200"
                            enterFrom="opacity-0 translate-y-2 sm:scale-95"
                            enterTo="opacity-100 translate-y-0 sm:scale-100"
                            leave="ease-in duration-150"
                            leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                            leaveTo="opacity-0 translate-y-2 sm:scale-95"
                        >
                            <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-3xl border border-indigo-500/20 dark:border-zinc-700 bg-white dark:bg-zinc-900 backdrop-blur-xl p-6 shadow-xl shadow-indigo-500/10">
                                {!isForgotPassword && !isOtpView && (
                                    <div className="flex items-start justify-between">
                                        <Dialog.Title className="sr-only">Authentication</Dialog.Title>
                                        <Link href="/" className="flex items-center justify-center gap-2 mb-4">
                                            <Mark className="w-8 h-8" />
                                            <div>
                                                <span className="text-2xl font-extrabold tracking-tight text-indigo-600 dark:text-indigo-400">KOM</span>
                                                <span className="text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">PLEX</span>
                                            </div>
                                        </Link>
                                    </div>
                                )}


                                {/* Tabs */}
                                {!isForgotPassword && !isOtpView && (
                                    <div className="flex bg-zinc-100 dark:bg-zinc-800/80 rounded-3xl p-1 mb-6 border border-indigo-500/20 dark:border-zinc-600 mx-auto">
                                        <button
                                            onClick={() => setActiveTab('login')}
                                            className={`flex-1 py-3 px-4 rounded-3xl text-sm font-medium transition-all duration-300 ${activeTab === 'login'
                                                ? 'bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-500/30 dark:border-zinc-600'
                                                : 'text-zinc-700 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white/50 dark:hover:bg-zinc-800'
                                                }`}
                                        >
                                            ចូលទៅកាន់
                                        </button>
                                        <button
                                            onClick={() => setActiveTab('signup')}
                                            className={`flex-1 py-3 px-4 rounded-3xl text-sm font-medium transition-all duration-300 ${activeTab === 'signup'
                                                ? 'bg-white dark:bg-zinc-900 text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-500/30 dark:border-zinc-600'
                                                : 'text-zinc-700 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-white/50 dark:hover:bg-zinc-800'
                                                }`}
                                        >
                                            ចុះឈ្មោះ
                                        </button>
                                    </div>
                                )}

                                {/* Forms */}
                                {activeTab === 'login' && (
                                    <LogIn
                                        loginIdentifier={loginIdentifier}
                                        setLoginIdentifier={setLoginIdentifier}
                                        loginPassword={loginPassword}
                                        setLoginPassword={setLoginPassword}
                                        showPassword={showPassword}
                                        setShowPassword={setShowPassword}
                                        isLoginValid={isLoginValid}
                                        handleLogin={handleLogin}
                                        isSubmitting={isSubmitting}
                                        errorMessage={formError}
                                        onForgotPasswordChange={setIsForgotPassword}
                                    />
                                )}

                                {activeTab === 'signup' && (
                                    <SignUp
                                        signupData={signupData}
                                        setSignupData={setSignupData}
                                        showPassword={showPassword}
                                        setShowPassword={setShowPassword}
                                        showConfirmPassword={showConfirmPassword}
                                        setShowConfirmPassword={setShowConfirmPassword}
                                        isSignupValid={isSignupValid}
                                        handleSignup={handleSignup}
                                        handleProfileImageChange={handleProfileImageChange}
                                        isSubmitting={isSubmitting}
                                        errorMessage={formError}
                                        showOtpView={isOtpView}
                                        otpCode={otpCode}
                                        setOtpCode={setOtpCode}
                                        otpEmail={otpEmail}
                                        onVerifyOtp={handleVerifyOtp}
                                        onResendOtp={onResendOtp}
                                        otpExpiresIn={otpExpiresIn}
                                    />
                                )}

                                {/* Divider + Social Login — hidden when forgot password or OTP view is active */}
                                {!isForgotPassword && !isOtpView && (<>
                                    <div className="my-6 flex items-center  mx-auto">
                                        <div className="flex-1 border-t border-indigo-500/20 dark:border-indigo-800/20"></div>
                                        <span className="px-4 text-sm text-gray-500 dark:text-zinc-400">ឬ</span>
                                        <div className="flex-1 border-t border-indigo-500/20 dark:border-indigo-800/20"></div>
                                    </div>

                                    {/* Social Login */}
                                    <div className="flex gap-2 mx-auto">
                                        {socialPlatforms.map((platform, index) => (
                                            <button
                                                key={index}
                                                onClick={() => handleSocialLogin(platform.provider)}
                                                className="flex-1 bg-white dark:bg-zinc-800 border border-indigo-500/20 dark:border-zinc-600 text-zinc-700 dark:text-zinc-300 py-3 px-4 rounded-3xl font-medium hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                                disabled={isSubmitting}
                                            >
                                                {platform.icon}
                                            </button>
                                        ))}
                                    </div>
                                </>)}
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition.Root>
    );
}

