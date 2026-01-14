"use client";

import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@radix-ui/react-accordion";

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="w-full overflow-x-hidden">
        <main className="w-full">
          <section className="relative h-screen overflow-hidden rounded-bl-[170px]">
            <Image
              src="/images/image.avif"
              alt="Background"
              fill
              priority // بيخلي Next.js يحمل الصورة دي فوراً لأنها في أول الصفحة
              className="object-cover -z-10" // object-cover بديل لـ bg-cover، و z-10 عشان تكون ورا الكلام
            />

            <div className="relative z-10">
              <nav className="p-7 pl-16 pr-16 relative">
                <div className="flex items-center">
                  <h1 className="text-2xl font-bold text-white">Blogr</h1>
                  <div className="flex justify-between w-full">
                    <div className="ml-4 hidden md:flex justify-between w-full">
                      <NavigationMenu>
                        <NavigationMenuItem className="hidden md:block">
                          <NavigationMenuTrigger className="bg-transparent text-white">
                            Product
                          </NavigationMenuTrigger>
                          <NavigationMenuContent>
                            <ul className="grid w-75 gap-4">
                              <li>
                                <NavigationMenuLink asChild>
                                  <Link href="#">
                                    <div className="font-medium">
                                      Components
                                    </div>
                                    <div className="text-muted-foreground">
                                      Browse all components in the library.
                                    </div>
                                  </Link>
                                </NavigationMenuLink>
                                <NavigationMenuLink asChild>
                                  <Link href="#">
                                    <div className="font-medium">
                                      Documentation
                                    </div>
                                    <div className="text-muted-foreground">
                                      Learn how to use the library.
                                    </div>
                                  </Link>
                                </NavigationMenuLink>
                                <NavigationMenuLink asChild>
                                  <Link href="#">
                                    <div className="font-medium">Blog</div>
                                    <div className="text-muted-foreground">
                                      Read our latest blog posts.
                                    </div>
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            </ul>
                          </NavigationMenuContent>
                        </NavigationMenuItem>
                        <NavigationMenuItem className="hidden md:block">
                          <NavigationMenuTrigger className="bg-transparent text-white">
                            Company
                          </NavigationMenuTrigger>
                          <NavigationMenuContent>
                            <ul className="grid w-75 gap-4">
                              <li>
                                <NavigationMenuLink asChild>
                                  <Link href="#">
                                    <div className="font-medium">
                                      Components
                                    </div>
                                    <div className="text-muted-foreground">
                                      Browse all components in the library.
                                    </div>
                                  </Link>
                                </NavigationMenuLink>
                                <NavigationMenuLink asChild>
                                  <Link href="#">
                                    <div className="font-medium">
                                      Documentation
                                    </div>
                                    <div className="text-muted-foreground">
                                      Learn how to use the library.
                                    </div>
                                  </Link>
                                </NavigationMenuLink>
                                <NavigationMenuLink asChild>
                                  <Link href="#">
                                    <div className="font-medium">Blog</div>
                                    <div className="text-muted-foreground">
                                      Read our latest blog posts.
                                    </div>
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            </ul>
                          </NavigationMenuContent>
                        </NavigationMenuItem>
                        <NavigationMenuItem className="hidden md:block">
                          <NavigationMenuTrigger className="bg-transparent text-white">
                            Contact Us
                          </NavigationMenuTrigger>
                          <NavigationMenuContent>
                            <ul className="grid w-75 gap-4">
                              <li>
                                <NavigationMenuLink asChild>
                                  <Link href="#">
                                    <div className="font-medium">
                                      Components
                                    </div>
                                    <div className="text-muted-foreground">
                                      Browse all components in the library.
                                    </div>
                                  </Link>
                                </NavigationMenuLink>
                                <NavigationMenuLink asChild>
                                  <Link href="#">
                                    <div className="font-medium">
                                      Documentation
                                    </div>
                                    <div className="text-muted-foreground">
                                      Learn how to use the library.
                                    </div>
                                  </Link>
                                </NavigationMenuLink>
                                <NavigationMenuLink asChild>
                                  <Link href="#">
                                    <div className="font-medium">Blog</div>
                                    <div className="text-muted-foreground">
                                      Read our latest blog posts.
                                    </div>
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            </ul>
                          </NavigationMenuContent>
                        </NavigationMenuItem>
                      </NavigationMenu>
                      <div className="mb-1 flex gap-1.5">
                        <Button
                          variant="ghost"
                          className="rounded-3xl pe-7 ps-7 text-white"
                        >
                          Login
                        </Button>
                        <Button
                          variant="outline"
                          className="border-0 rounded-3xl pe-7 ps-7 text-orange-600"
                        >
                          SignUp
                        </Button>
                      </div>
                    </div>
                  </div>
                  <button
                    className="ml-auto text-3xl md:hidden text-white"
                    onClick={() => setIsOpen(!isOpen)}
                  >
                    ☰
                  </button>
                </div>
                {isOpen && (
                  <div className="absolute top-full left-0 w-full flex justify-center px-6 z-50 md:hidden ">
                    <div className="w-full max-w-112.5 bg-white pt-8 rounded-md shadow-2xl text-[#1f3f5b] p-10">
                      <ul className="flex flex-col text-center w-full border-b pb-6 border-gray-300">
                        <Accordion type="single" collapsible className="w-full">
                          {/* 1. Product */}
                          <AccordionItem
                            value="product"
                            className="border-none"
                          >
                            <AccordionTrigger className="text-[#1f3f5b] font-semibold py-3 flex mx-auto items-center gap-1 [&[data-state=open]>svg]:rotate-180">
                              <span>Product</span>
                              <ChevronDown className=" text-orange-600 h-4 w-4 transition-transform duration-200" />
                            </AccordionTrigger>
                            <AccordionContent className="bg-gray-100 rounded-lg p-4">
                              <ul className="flex flex-col gap-4 text-center">
                                <li>
                                  <Link href="#">Components</Link>
                                </li>
                                <li>
                                  <Link href="#">Documentation</Link>
                                </li>
                                <li>
                                  <Link href="#">Blog</Link>
                                </li>
                              </ul>
                            </AccordionContent>
                          </AccordionItem>

                          {/* 2. Company */}
                          <AccordionItem
                            value="company"
                            className="border-none"
                          >
                            <AccordionTrigger className="flex justify-center items-center gap-1 mx-auto text-[#1f3f5b] hover:no-underline font-semibold py-3 [&[data-state=open]>svg]:rotate-180">
                              <span>Company</span>
                              <ChevronDown className=" text-orange-600 h-4 w-4 transition-transform duration-200" />
                            </AccordionTrigger>
                            <AccordionContent className="bg-gray-100 rounded-lg p-4">
                              <ul className="flex flex-col gap-4 text-center">
                                <li>
                                  <Link href="#">About</Link>
                                </li>
                                <li>
                                  <Link href="#">Team</Link>
                                </li>
                                <li>
                                  <Link href="#">Careers</Link>
                                </li>
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                          <AccordionItem
                            value="ContactUs"
                            className="border-none"
                          >
                            <AccordionTrigger className="flex justify-center items-center mx-auto gap-1 text-[#1f3f5b] hover:no-underline font-semibold py-3 [&[data-state=open]>svg]:rotate-180">
                              <span>Contact Us</span>
                              <ChevronDown className=" text-orange-600 h-4 w-4 transition-transform duration-200" />
                            </AccordionTrigger>
                            <AccordionContent className="bg-gray-100 rounded-lg p-4">
                              <ul className="flex flex-col gap-4 text-center">
                                <li>
                                  <Link href="#">About</Link>
                                </li>
                                <li>
                                  <Link href="#">Team</Link>
                                </li>
                                <li>
                                  <Link href="#">Careers</Link>
                                </li>
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </ul>

                      <div className="mt-6 flex flex-col gap-3">
                        <Button
                          variant="ghost"
                          className="cursor-pointer text-[#1f3f5b] font-semibold w-30 mx-auto rounded-3xl py-5"
                        >
                          Login
                        </Button>
                        <Button
                          variant="outline"
                          className="cursor-pointer w-30 mx-auto rounded-3xl py-5 bg-linear-to-r from-[#ff8f70] to-[#ff525d] text-white"
                        >
                          Sign Up
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </nav>

              <div className=" flex flex-col min-h-screen justify-center items-center">
                <h1 className=" text-white text-3xl sm:text-4xl md:text-5xl lg:text-7xl">
                  A modern publishing platform
                </h1>
                <h4 className=" text-white text-md pt-2 sm:text-lg md:text-xl lg:text-2xl">
                  Grow your audience and build your online brand
                </h4>

                <div className="flex justify-center gap-4 pt-6">
                  <Button
                    variant="outline"
                    className="rounded-3xl text-orange-600 transition duration-500 ease-in-out hover:bg-gray-200"
                  >
                    Start for free
                  </Button>
                  <Button
                    variant="ghost"
                    className="rounded-3xl border text-white transition duration-500 ease-in-out hover:bg-gray-100"
                  >
                    Learn more
                  </Button>
                </div>
              </div>
            </div>
          </section>

          <section className="relative py-50 overflow-hidden p-10 ">
            <h1 className="text-center font-bold text-gray-800text-xl sm:text-2xl md:text-3xl lg:text-4xl">
              Designed for the future
            </h1>
            <div className="mt-20 grid grid-cols-1 md:grid-cols-2 items-center gap-16 mx-auto">
              <div className="order-2 md:order-1 px-6 md:px-0 max-w-xl mx-auto text-center md:text-left">
                <div>
                  <h2 className="text-xl md:text-2xl font-semibold text-gray-800 ">
                    Introducing an extensible editor
                  </h2>
                  <p className="mt-4 text-gray-500 text-sm md:text-base leading-relaxed">
                    Blogr features an exceedingly intuitive interface which lets
                    you focus on one thing: creating content. The editor
                    supports management of multiple blogs and allows easy
                    manipulation of embeds such as images, videos, and Markdown.
                    easy manipulation of embeds such as images, videos, and
                    Markdown. easy manipulation of embeds such as images,
                  </p>
                </div>
                <div className="mt-10">
                  <h2 className="ttext-xl md:text-2xl font-semibold text-gray-800">
                    Robust content management
                  </h2>
                  <p className="mt-4 text-gray-500 text-sm md:text-base leading-relaxed">
                    Flexible content management enables users to easily move
                    through posts. Increase the usability of your blog by adding
                    customized categories, sections, format, or flow.
                    categories, sections, format, or flow. blog by adding
                    customized
                  </p>
                </div>
              </div>
              <div className="hidden md:block order-1 md:order-2 relative ">
                <div className=" md:absolute md:right-0 md:translate-x-1/4 md:top-1/2 md:-translate-y-1/2">
                  <Image
                    src="/images/illustration-editor-desktop.svg"
                    alt="Editor Illustration"
                    width={1440}
                    height={600}
                    className=" w-full max-w-md md:max-w-none"
                  />
                </div>
              </div>
              <div className=" order-1 md:order-2 relative ">
                <div className=" md:hidden md:-right-40 md:top-1/2 md:-translate-y-1/2">
                  <Image
                    src="/images/illustration-editor-mobile.svg"
                    alt="Editor Illustration"
                    width={1440}
                    height={600}
                    className=" w-full max-w-md md:max-w-none mx-auto"
                  />
                </div>
              </div>
            </div>
          </section>

          <section className="relative mt-20 md:mt-25 pb-20 px-6 ">
            <div
              className="bg-[#2c2d3f] rounded-tr-[120px] rounded-bl-[120px] relative z-10 bg-no-repeat bg-position-[left_-8rem_bottom_28rem]  md:bg-position-[left_-14rem_bottom_-5rem]  
               bg-size-[150%] md:bg-auto md:pb-8"
              style={{
                backgroundImage: "url('/images/bg-pattern-circles.svg')",
              }}
            >
              <div className="container grid grid-cols-1 md:grid-cols-2 gap-30 items-center relative min-h-100">
                <div className="relative h-full md:block order-1 ">
                  <Image
                    src="/images/illustration-phones.svg"
                    alt="Phones Illustration"
                    width={600}
                    height={600}
                    className="relative md:absolute -top-55 md:-top-24 lg:-top-19 z-20 md:ml-19"
                  />
                </div>
                <div className="text-white text-center md:text-left md:py-20 order-2 relative z-20 -top-78 md:top-0 max-w-87.5 sm:max-w-none mx-auto">
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                    State of the Art Infrastructure
                  </h2>
                  <p className="text-gray-300 leading-loose text-base md:text-lg mx-auto md:mx-0 opacity-90 px-4 md:px-0">
                    With reliability and speed in mind, worldwide data centers
                    provide the backbone for ultra-fast connectivity. This
                    ensures your site will load instantly, no matter where your
                    readers are, keeping your site competitive.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="pt-5 mt-10 pb-10">
            <div className="grid grid-cols-1 md:grid-cols-2  ">
              <div className="hidden md:block relative overflow-hidden">
                <Image
                  src="/images/illustration-laptop-desktop.svg"
                  alt="Laptop Illustration"
                  width={600}
                  height={600}
                  className="w-full h-auto relative -translate-x-[28.5%]"
                />
              </div>
              <div className="block md:hidden relative">
                <Image
                  src="/images/illustration-laptop-mobile.svg"
                  alt="Laptop Illustration"
                  width={600}
                  height={600}
                  className="w-full h-auto"
                />
              </div>
              <div className="flex flex-col justify-center px-10 md:px-10 pt-10 text-center md:text-left">
                <div>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                    Free, open, simple
                  </h2>
                  <p className="text-gray-700 leading-loose text-base md:text-lg mx-auto md:mx-0 opacity-90 mb-6">
                    Blogr is a free and open source application backed by a
                    large community of helpful developers. It supports features
                    such as code syntax highlighting, RSS feeds, social media
                    integration, third-party commenting tools, and works
                    seamlessly with Google Analytics. The architecture is clean
                    and is relatively easy to learn. Blogr is built on top of
                    reliable, open source technologies like React, Vue, and
                    Node.js. This gives you the ability to build fast, robust
                    websites that are easy to maintain.
                  </p>
                </div>
                <div>
                  <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                    Powerful tooling
                  </h2>
                  <p className="text-gray-700 leading-loose text-base md:text-lg mx-auto md:mx-0 opacity-90 mb-6">
                    Blogr is a free and open source application backed by a
                    large community of helpful developers. It supports features
                    such as code syntax highlighting, RSS feeds, social media
                    integration, third-party commenting tools, and works
                    seamlessly with Google Analytics. The architecture is clean
                    and is relatively easy.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <footer className="bg-[#1d1e29] rounded-tr-[120px] text-white pt-15 pb-15 mt-15">
            <div className="grid grid-cols-1 md:grid-cols-4 text-center md:text-start gap-10 md:gap-0">
              <div className="flex justify-center">
                <h4 className="text-2xl font-bold mb-5 md:mb-0">Blogr</h4>
              </div>
              <div>
                <h4 className="pb-5 font-bold text-lg">Product</h4>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/"
                      className="hover:text-blue-600 transition-colors"
                    >
                      overview
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="hover:text-blue-600 transition-colors"
                    >
                      Pricing
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="hover:text-blue-600 transition-colors"
                    >
                      Marketplace
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="hover:text-blue-600 transition-colors"
                    >
                      Features
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="hover:text-blue-600 transition-colors"
                    >
                      Integrations
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="pb-5 font-bold text-lg">Company</h4>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/"
                      className="hover:text-blue-600 transition-colors"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="hover:text-blue-600 transition-colors"
                    >
                      Team
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="hover:text-blue-600 transition-colors"
                    >
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="hover:text-blue-600 transition-colors"
                    >
                      Careers
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="pb-5 font-bold text-lg">Connect</h4>
                <ul className="space-y-2">
                  <li>
                    <Link
                      href="/"
                      className="hover:text-blue-600 transition-colors"
                    >
                      Contact
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="hover:text-blue-600 transition-colors"
                    >
                      Newsletter
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/"
                      className="hover:text-blue-600 transition-colors"
                    >
                      LikedIn
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </footer>
        </main>
      </div>
    </>
  );
}
