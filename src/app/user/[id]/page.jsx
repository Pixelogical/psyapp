"use client";
import { notFound } from "next/navigation";
import { useState } from "react";
import { useAppointmentStore } from "@/store/appointmentStore";
import { use } from "react";
import TimeSlot from "@/Components/Doctor/TimeSlot";
import doctors from "@/app/booking/temp.json";
import moment, { Moment } from "moment-jalaali";
import Calendar from "@/Components/Doctor/Calendar";
import Info from "@/Components/Doctor/Info";
import {
  Bell,
  ClipboardPlus,
  Clock,
  Heart,
  LogOut,
  PencilLine,
  User,
  UserPen,
} from "lucide-react";
import Toman from "@/../../public/images/util/toman.svg";
import NotifBadge from "@/Components/Util/NotifBadge";

export default function BookingDetail({ params }) {
  const { id } = use(params);

  return (
    <div className="flex w-full max-w-screen-xl m-auto p-6">
      <div className="flex-1/4 border-2 border-base-300 rounded-lg m-2 bg-base-100">
        <div class="lg:col-span-2">
          <div class="sticky-outer-wrapper z-1">
            <div class="sticky-inner-wrapper">
              <div>
                <div class="lg:bg-neutral-000 w-full lg:border-complete-200 lg:rounded-medium overflow-hidden">
                  <div class="mx-5 lg:mx-4 lg:py-4 bg-neutral-000 lg:border-complete-b">
                    <div class="flex justify-between items-center mb-2 pb-5 lg:pb-0 styles_ProfileSidebarUserCard__info__gRs23">
                      <div class="flex flex-col">
                        <p class="text-h5 text-neutral-800">حسین سخاوتی مقدم</p>
                        <p class="text-body-1 text-neutral-400 styles_ProfileSidebarUserCard__userPhone__lcCD0">
                          ۰۹۳۸۹۳۹۸۱۸۹
                        </p>
                      </div>
                      <a
                        class="styles_Link__RMyqc"
                        data-cro-id="profile-edit"
                        href="/profile/personal-info/">
                        <div class="flex">
                          <UserPen className="text-primary" />
                        </div>
                      </a>
                    </div>
                    <div class="overflow-auto -mx-5 px-5 styles_ProfileSidebarUserCard__touchpoints__Rbb7E">
                      <div class="w-full gap-2 mt-2 flex lg:flex-col">
                        <div class="py-2 lg:mt-2 min-w-max">
                          <div class="flex items-center grow">
                            <div class="grow">
                              <div class="flex items-center justify-between">
                                <a
                                  class="styles_Link__RMyqc"
                                  target="_blank"
                                  href="https://www.digikala.com/wealth/landing/digital-gold/">
                                  <h3 class="text-body-1 color-800 ml-2 pointer">
                                    ویزیت های فعال
                                  </h3>
                                </a>
                                <div class="flex justify-start items-center text-neutral-800">
                                  <div class="ml-1 text-subtitle-strong text-neutral-800">
                                    <NotifBadge count={5} />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div class="py-2 cursor-pointer min-w-max">
                          <div>
                            <div class="flex items-center grow">
                              <div class="grow">
                                <div class="flex items-center justify-between">
                                  <h3 class="text-body-1 color-800 ml-2">
                                    کیف پول
                                  </h3>
                                  <div class="flex justify-start items-center text-neutral-800">
                                    <div class="ml-1 text-subtitle-strong text-neutral-800">
                                      -
                                    </div>
                                    <div class="w-4 h-4 text-neutral-400">
                                      <div class="flex">
                                        <Toman
                                          style={{
                                            width: 18,
                                            height: 18,
                                            fill: "black",
                                          }}
                                        />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="bg-neutral-000 flex-col lg:pb-2 border-b border-base-300 odd:border-l px-3">
                    <div
                      data-cro-id="profile-sidebar-menu"
                      class="relative px-5 styles_ProfileSidebarMenuItem__YvbVJ">
                      <a
                        class="cursor-pointer py-3 break-words block"
                        href="/profile/">
                        <div class="flex justify-between items-center">
                          <div class="flex shrink-0 ml-4">
                            <ClipboardPlus />
                          </div>
                          <div class="grow text-right">
                            <span class="grow text-neutral-700 text-body1-strong">
                              خلاصه ویزیت ‌ها
                            </span>
                            <div></div>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div
                      data-cro-id="profile-sidebar-menu"
                      class="relative px-5 styles_ProfileSidebarMenuItem__YvbVJ">
                      <a
                        class="cursor-pointer py-3 break-words block border-t border-base-300"
                        href="/profile/lists/">
                        <div class="flex justify-between items-center">
                          <div class="flex shrink-0 ml-4">
                            <Heart />
                          </div>
                          <div class="grow text-right">
                            <span class="grow text-neutral-700 text-body1-strong">
                              لیست‌های من
                            </span>
                            <div></div>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div
                      data-cro-id="profile-sidebar-menu"
                      class="relative px-5 styles_ProfileSidebarMenuItem__YvbVJ">
                      <a
                        class="cursor-pointer py-3 break-words block border-t border-base-300"
                        href="/profile/notification/">
                        <div class="flex justify-between items-center">
                          <div class="flex shrink-0 ml-4">
                            <Bell />
                          </div>
                          <div class="grow text-right">
                            <span class="grow text-neutral-700 text-body1-strong">
                              پیام‌ها
                            </span>
                            <div></div>
                          </div>
                          <div class="flex items-center shrink-0 mr-4">
                            <NotifBadge count={1} />
                          </div>
                        </div>
                      </a>
                    </div>
                    <div
                      data-cro-id="profile-sidebar-menu"
                      class="relative px-5 styles_ProfileSidebarMenuItem__YvbVJ">
                      <a
                        class="cursor-pointer py-3 break-words block border-t border-base-300"
                        href="/profile/user-history/">
                        <div class="flex justify-between items-center">
                          <div class="flex shrink-0 ml-4">
                            <Clock />
                          </div>
                          <div class="grow text-right">
                            <span class="grow text-neutral-700 text-body1-strong">
                              بازدید‌های اخیر
                            </span>
                            <div></div>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div
                      data-cro-id="profile-sidebar-menu"
                      class="relative px-5 styles_ProfileSidebarMenuItem__YvbVJ">
                      <div class="absolute bg-primary right-0 [ top-[8px] h-[calc(100%-16px)] w-1 rounded-tr-sm rounded-br-sm ]"></div>
                      <a
                        class="cursor-pointer py-3 break-words block border-t border-base-300"
                        href="/profile/personal-info/">
                        <div class="flex justify-between items-center">
                          <div class="flex shrink-0 ml-4">
                            <User />
                          </div>
                          <div class="grow text-right">
                            <span class="grow text-neutral-700 text-body1-extra">
                              اطلاعات حساب کاربری
                            </span>
                            <div></div>
                          </div>
                        </div>
                      </a>
                    </div>
                    <div
                      data-cro-id="profile-sidebar-menu"
                      class="relative px-5 styles_ProfileSidebarMenuItem__YvbVJ">
                      <span class="cursor-pointer py-3 break-words block border-t border-base-300">
                        <div class="flex justify-between items-center">
                          <div class="flex shrink-0 ml-4">
                            <LogOut />
                          </div>
                          <div class="grow text-right">
                            <span class="grow text-neutral-700 text-body1-strong">
                              خروج از حساب کاربری
                            </span>
                            <div></div>
                          </div>
                        </div>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-3/4 border-2 border-base-300 rounded-lg m-2 bg-base-100">
        <div class="lg:rounded-medium relative styles_Frame__Lu_I7 mb-4 bg-neutral-000">
          <div class="px-6 pb-6 flex flex-col lg:grid lg:grid-cols-2">
            <div class="bg-neutral-000 flex justify-between items-center py-3 lg:py-4 styles_InfoCard__uPtbJ border-b border-base-300 odd:border-l px-3">
              <div>
                <div class="flex items-center">
                  <p class="text-body-1 text-neutral-500 ml-1">
                    نام و نام خانوادگی
                  </p>
                  <div class="rounded-large px-2 text-caption-strong text-neutral-000 bg-hint-object-success">
                    تایید شده
                  </div>
                </div>
                <p class="text-subtitle-strong text-neutral-700 styles_InfoCard__value__mI6GY">
                  حسین سخاوتی مقدم
                </p>
              </div>
              <div
                data-cro-id="action-icon"
                data-test-id="action-edit-name"
                class="cursor-pointer pr-1 pl-4">
                <span class="hidden lg:inline-block">
                  <div class="flex">
                    <PencilLine size={24} />
                  </div>
                </span>
                <span class="inline-block lg:hidden">
                  <div class="flex text-neutral-400">
                    <PencilLine size={24} />
                  </div>
                </span>
              </div>
            </div>
            <div class="bg-neutral-000 flex justify-between items-center py-3 lg:py-4 styles_InfoCard__uPtbJ border-b border-base-300 odd:border-l px-3">
              <div>
                <div class="flex items-center">
                  <p class="text-body-1 text-neutral-500 ml-1">کد ملی</p>
                  <div class="rounded-large px-2 text-caption-strong text-neutral-000 bg-hint-object-success">
                    تایید شده
                  </div>
                </div>
                <p class="text-subtitle-strong text-neutral-700 styles_InfoCard__value__mI6GY">
                  ۲۲۱۰۲۵۷۱۳۱
                </p>
              </div>
              <div
                data-cro-id="action-icon"
                data-test-id="action-edit-nationalId"
                class="cursor-pointer pr-1 pl-4">
                <span class="hidden lg:inline-block">
                  <div class="flex">
                    <PencilLine size={24} />
                  </div>
                </span>
                <span class="inline-block lg:hidden">
                  <div class="flex text-neutral-400">
                    <PencilLine size={24} />
                  </div>
                </span>
              </div>
            </div>
            <div class="bg-neutral-000 flex justify-between items-center py-3 lg:py-4 styles_InfoCard__uPtbJ border-b border-base-300 odd:border-l px-3">
              <div>
                <div class="flex items-center">
                  <p class="text-body-1 text-neutral-500 ml-1">شماره موبایل</p>
                  <div class="rounded-large px-2 text-caption-strong text-neutral-000 bg-hint-object-success">
                    تاییدشده
                  </div>
                </div>
                <p class="text-subtitle-strong text-neutral-700 styles_InfoCard__value__mI6GY">
                  ۰۹۳۸۹۳۹۸۱۸۹
                </p>
              </div>
              <div
                data-cro-id="action-icon"
                data-test-id="action-edit-phone"
                class="cursor-pointer pr-1 pl-4">
                <span class="hidden lg:inline-block">
                  <div class="flex">
                    <PencilLine size={24} />
                  </div>
                </span>
                <span class="inline-block lg:hidden">
                  <div class="flex text-neutral-400">
                    <PencilLine size={24} />
                  </div>
                </span>
              </div>
            </div>
            <div class="bg-neutral-000 flex justify-between items-center py-3 lg:py-4 styles_InfoCard__uPtbJ border-b border-base-300 odd:border-l px-3">
              <div>
                <div class="flex items-center">
                  <p class="text-body-1 text-neutral-500 ml-1">ایمیل</p>
                </div>
                <p class="text-subtitle-strong text-neutral-700 styles_InfoCard__value__mI6GY"></p>
              </div>
              <div
                data-cro-id="action-icon"
                data-test-id="action-edit-email"
                class="cursor-pointer pr-1 pl-4">
                <div class="flex">
                  <PencilLine size={24} />
                </div>
              </div>
            </div>
            <div class="bg-neutral-000 flex justify-between items-center py-3 lg:py-4 styles_InfoCard__uPtbJ border-b border-base-300 odd:border-l px-3">
              <div>
                <div class="flex items-center">
                  <p class="text-body-1 text-neutral-500 ml-1">رمز عبور</p>
                </div>
                <p class="text-subtitle-strong text-neutral-700 styles_InfoCard__value__mI6GY"></p>
              </div>
              <div
                data-cro-id="action-icon"
                data-test-id="action-edit-password"
                class="cursor-pointer pr-1 pl-4">
                <div class="flex">
                  <PencilLine size={24} />
                </div>
              </div>
            </div>
            <div class="bg-neutral-000 flex justify-between items-center py-3 lg:py-4 styles_InfoCard__uPtbJ border-b border-base-300 odd:border-l px-3">
              <div>
                <div class="flex items-center">
                  <p class="text-body-1 text-neutral-500 ml-1">تاریخ تولد</p>
                  <div class="rounded-large px-2 text-caption-strong text-neutral-000 bg-hint-object-success">
                    تایید شده
                  </div>
                </div>
                <p class="text-subtitle-strong text-neutral-700 styles_InfoCard__value__mI6GY">
                  ۱۳۷۵/۳/۲
                </p>
              </div>
              <div
                data-cro-id="action-icon"
                data-test-id="action-edit-birthday"
                class="cursor-pointer pr-1 pl-4">
                <span class="hidden lg:inline-block">
                  <div class="flex">
                    <PencilLine size={24} />
                  </div>
                </span>
                <span class="inline-block lg:hidden">
                  <div class="flex text-neutral-400">
                    <PencilLine size={24} />
                  </div>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
