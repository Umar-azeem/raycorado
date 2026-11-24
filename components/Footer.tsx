import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/site";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="border-t rounded-xl border-border bg-[#55EBFE] text-[#013BB6]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link
            href="/"
            className="flex items-center gap-3 text-sm font-bold tracking-widest"
          >
            <div className=" h-24 w-72 overflow-hidden rounded-md">
              <Image
                src="/img/logo.png"
                alt="Ray Corado    A3D"
                width={160}
                height={160}
                className="h-full w-full object-cover"
              />
            </div>
          </Link>

          <p className="mt-5  max-w-xs text-sm leading-6 text-[#013BB6]">
            Digital experiences for companies with somewhere meaningful to go.
          </p>
        </div>
        <div>
          <h3 className="mb-5 text-sm font-semibold">Explore</h3>
          <div className="flex flex-col gap-3 text-sm text-[#013BB6]">
            <Link href="/about" className="">
              About
            </Link>
            <Link href="/privacy-policy" className="">
              Privacy Policy
            </Link>
            <Link href="/loan-programs" className="">
              Loan Programs
            </Link>
            <Link href="/contact" className="">
              Contact
            </Link>
          </div>
        </div>
        <div>
          <h3 className="mb-5 text-sm font-semibold">Capabilities</h3>
          <div className="flex flex-col gap-3 text-sm text-[#013BB6]">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/loan-programs/${s.slug}`}
                className="hover:text-primary"
              >
                {s.name}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-5 text-sm font-semibold">Connect with us</h3>
          <div className="mt-10">
            {/* <p className="text-sm font-medium text-muted-foreground mb-4">
                Connect with us
              </p> */}
            <div className="mt-10">
              <p className="text-sm font-medium text-muted-foreground mb-4">
                Connect with us
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex gap-4">
                  {/* Facebook */}
                  <a
                    href="https://www.facebook.com/RayCoradoHomes"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-primary/10 text-primary hover:bg-[#1877f2] hover:text-white transition-all duration-300 hover:scale-110 hover:-rotate-6"
                    aria-label="Facebook"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 320 512"
                      className="size-5"
                    >
                      <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
                    </svg>
                  </a>
                  {/* LinkedIn */}
                  <a
                    href="http://linkedin.com/in/raycorado/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-primary/10 text-primary hover:bg-[#0077b5] hover:text-white transition-all duration-300 hover:scale-110 hover:rotate-6"
                    aria-label="LinkedIn"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 448 512"
                      className="size-5"
                    >
                      <path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" />
                    </svg>
                  </a>
                  {/* Instagram */}
                  <a
                    href="https://www.instagram.com/raycorado/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-primary/10 text-primary hover:bg-[#c13584] hover:text-white transition-all duration-300 hover:scale-110 hover:rotate-6"
                    aria-label="Instagram"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 448 512"
                      className="size-5"
                    >
                      <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
                    </svg>
                  </a>
                </div>
                <div className="flex gap-4">
                  {" "}
                  <a
                    href="https://www.youtube.com/@raycorado/featured"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-full bg-primary/10 text-primary hover:bg-[#ff0000] hover:text-white transition-all duration-300 hover:scale-110 hover:-rotate-6"
                    aria-label="YouTube"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      viewBox="0 0 576 512"
                      className="size-5"
                    >
                      <path d="M549.7 124.1c-6.3-23.7-24.8-42.3-48.3-48.6C458.8 64 288 64 288 64S117.2 64 74.6 75.5c-23.5 6.3-42 24.9-48.3 48.6-11.4 42.9-11.4 132.3-11.4 132.3s0 89.4 11.4 132.3c6.3 23.7 24.8 41.5 48.3 47.8C117.2 448 288 448 288 448s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48.3-47.8 11.4-42.9 11.4-132.3 11.4-132.3s0-89.4-11.4-132.3zm-317.5 213.5V175.2l142.7 81.2-142.7 81.2z" />
                    </svg>
                  </a>
                  {/* Zillow */}
                  <a
                    href="https://www.zillow.com/profile/raycorado"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex size-11 p-2 items-center justify-center rounded-full bg-primary/10 text-primary transition-all duration-300 hover:scale-110 hover:-rotate-6 hover:bg-[#006AFF] hover:text-white"
                    aria-label="Zillow"
                  >
                    <svg
                      width="110"
                      height="24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 110 24.09"
                    >
                      {" "}
                      <g clip-path="url(#a)">
                        {" "}
                        <path
                          d="M14.29 7.345c.3-.067.614.049.795.297l1.11 1.508a.774.774 0 0 1-.167 1.085c-2.277 1.674-4.744 3.9-6.163 5.526-.034.038-.009.044.014.035 2.525-.935 8.329-2.315 11.124-2.702V9.608l.003.002c0-.456-.21-.894-.57-1.18l-.185-.148-8.807-6.96a1.507 1.507 0 0 0-1.865 0S3.158 6.387.57 8.43C.21 8.716 0 9.15 0 9.609v2.84C6.255 9.44 12.573 7.731 14.29 7.344Z"
                          fill="#0041D9"
                        ></path>{" "}
                        <path
                          d="M5.915 20.835a.77.77 0 0 1-.889-.214 86.356 86.356 0 0 1-1.272-1.565.778.778 0 0 1 .02-.992c1.221-1.41 4.872-5.362 6.55-6.478.037-.024.027-.048-.014-.038-2.057.555-8.022 2.766-10.31 3.888v6.72c0 .832.672 1.504 1.505 1.504H19.5c.83 0 1.505-.672 1.505-1.502v-5.422c-3.065.433-11.066 2.415-15.09 4.102v-.003Z"
                          fill="#0041D9"
                        ></path>{" "}
                        <path
                          d="M49.753 9.274h-4.182v14.388h4.182V9.274ZM26.892 23.662v-2.357l9.71-13.58v-.281h-9.543v-3.76h15.79V6.04l-9.542 13.582v.28h9.822v3.76H26.892v.001Zm25.87 0V2.982h4.168v20.68h-4.168Zm7.186 0V2.982h4.168v20.68h-4.168Zm6.036-7.186c0-4.622 3.173-7.618 7.977-7.618 4.803 0 7.976 2.996 7.978 7.618 0 4.648-3.202 7.618-7.977 7.618s-7.978-2.995-7.978-7.617v-.001Zm11.769 0c0-2.382-1.574-4.061-3.792-4.061s-3.82 1.68-3.82 4.062c0 2.381 1.574 4.09 3.821 4.09 2.248 0 3.792-1.71 3.792-4.09l-.002-.001Zm8.505 7.186L81.938 9.29h4.235l2.917 10.302h.28L91.92 9.29h4.152l2.748 10.3h.28l2.859-10.303h4.123l-4.346 14.372h-5.413l-2.188-9.514h-.28l-2.16 9.516h-5.44.002Zm21.875-15.547h-.18V6.82h.608c.305 0 .503.155.503.393 0 .22-.186.374-.446.386h-.024l.507.516h-.228l-.484-.507h-.257v.507l.001-.001Zm0-1.147v.494h.428c.2 0 .323-.094.323-.248 0-.153-.123-.245-.323-.245h-.428v-.001Z"
                          fill="#111116"
                        ></path>{" "}
                        <path
                          d="M108.457 9.013a1.541 1.541 0 0 1-1.522-1.244 1.541 1.541 0 0 1 .424-1.395 1.537 1.537 0 0 1 1.394-.424 1.54 1.54 0 0 1 1.216 1.216 1.532 1.532 0 0 1-.424 1.394 1.53 1.53 0 0 1-1.091.453h.003Zm-.004-2.874a1.32 1.32 0 0 0-.939.389 1.325 1.325 0 0 0-.364 1.2 1.329 1.329 0 0 0 2.243.678 1.329 1.329 0 0 0-.942-2.269l.002.002Zm-63.03-.936c0-1.25.932-2.177 2.24-2.177 1.307 0 2.238.926 2.238 2.177 0 1.252-.931 2.177-2.239 2.177-1.307 0-2.239-.901-2.24-2.177h.001Z"
                          fill="#111116"
                        ></path>{" "}
                      </g>{" "}
                      <defs>
                        {" "}
                        <clipPath id="a">
                          {" "}
                          <path fill="#fff" d="M0 0h110v24H0z"></path>{" "}
                        </clipPath>{" "}
                      </defs>{" "}
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-border px-5 py-6 text-xs text-[#013BB6] sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <span>© 2026 Ray Corado. All rights reserved.</span>
        <span>
          Built for what&apos;s next{" "}
          <ArrowUpRight className="ml-1 inline size-3 text-primary" />
        </span>
      </div>
    </footer>
  );
}
