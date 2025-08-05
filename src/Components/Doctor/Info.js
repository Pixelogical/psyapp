import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Video, CircleCheck } from "lucide-react";
import doctors from "@/app/booking/temp.json";
import Comment from "@/Components/Doctor/Comment";
import { useRef } from "react";

const Info = ({ id }) => {
  const doctor = doctors.find(doctor => String(doctor.id) === String(id));
  const commentsRef = useRef(null);

  const scrollToComments = () => {
    console.log(commentsRef.current);

    commentsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="card flex flex-col w-full p-5 bg-base-200">
      <div className="flex">
        <figure className="ml-5 relative">
          <Image
            src={doctor.avatarUrl}
            alt={doctor.fullName}
            className="rounded-xl"
            width={160}
            height={160}
          />
          {doctor.consultationType === "video" && (
            <Video
              className="p-1 w-6 h-6 bg-base-100 rounded-full shadow-sm absolute shadow-gray-400 left-1 bottom-1"
              fill="black"
              strokeWidth={0}
            />
          )}
        </figure>
        <div className="flex flex-col w-full justify-between p-2 relative">
          <div className="static lg:absolute lg:left-2 flex bg-green-300 px-1 py-0.5 w-fit items-center rounded-lg">
            <CircleCheck
              className="-mt-0.5"
              color={"oklch(62.7% 0.194 149.214)"}
              size={13}
            />
            <h2 className="text-green-600 p-0.5 text-xs mr-0.5">
              کد نظام پزشکی : 265
            </h2>
          </div>

          <div className="">
            <h2 className="font-bold text-2xl">{doctor.fullName}</h2>
            <p className="text-sm text-gray-500">{doctor.specialty}</p>
          </div>
          <div className="">
            <div className="flex">
              <div className="rating rating-xs">
                <div
                  className="mask mask-star bg-yellow-500"
                  aria-label="1 star"></div>
                <div
                  className="mask mask-star bg-yellow-500"
                  aria-label="2 star"></div>
                <div
                  className="mask mask-star bg-yellow-500"
                  aria-label="3 star"
                  aria-current="true"></div>
                <div
                  className="mask mask-star bg-yellow-500"
                  aria-label="4 star"></div>
                <div
                  className="mask mask-star bg-yellow-500"
                  aria-label="5 star"></div>
              </div>
              <h4 className="text-sm mr-2">(35)</h4>
            </div>
            <h3 className="text-sm">یه داده اضافه لورم ایپسوم</h3>
          </div>
        </div>
      </div>
      <div
        role="tablist"
        className="tabs tabs-border mt-2 flex w-full justify-center">
        <a role="tab" className="tab flex flex-1 tab-active">
          معرفی
        </a>
        <a role="tab" onClick={scrollToComments} className="tab flex flex-1 ">
          دیدگاه‌ها
        </a>
      </div>
      <div className="p-1 lg:p-5">
        <div className="">
          <h2 className="font-bold text-lg">
            درباره دکتر فلان فلانی تخصص فلان شناسی
          </h2>
        </div>
        <p className="mt-4 text-md">
          <strong>دکتر سارا موسوی لاریجانی تخصص بیماری‌های داخلی</strong> با
          شماره نظام پزشکی 138466 یکی از متخصصان داخلی در ساری است. شما
          می‌توانید برای درمان بیماری‌های شایع داخلی مانند دیابت، تیرویید،
          بیماری‌های گوارشی، آسم و آلرژی از طریق رزرو نوبت قبلی به این پزشک
          متخصص مراجعه کنید. همچنین درمان سنگ و سنگ کیسه صفرا هم تحت نظر ایشان
          انجام می‌شود.
        </p>
        <p className="mt-4 text-md">
          <strong>
            نظرات درباره دکتر سارا موسوی لاریجانی تخصص بیماری‌های داخلی{" "}
          </strong>
          <br />
          نظر بیماران درباره این متخصص این است که مشاوره پزشکی و تشخیص به‌موقع
          ایشان باعث شده است تا بتوانند بیماری‌های خود را در مرحله اولیه بروز
          علائم درمان کنند. صبر و حوصله این پزشک در پاسخگویی به مراجعه‌کنندگان
          هم نقطه قوت مهمی است که اکثر بیماران به آن اشاره کرده‌اند.
          <br />
          <strong>سوابق تحصیلی و افتخارات </strong>
          <br />
          سوابق تحصیلی و افتخارات ایشان از این قرار است: · دارای دکترای حرفه‌ای
          پزشکی ·دارای بورد تخصصی بیماری‌های داخلی در بخش بعدی با خدمات این پزشک
          آشنا می‌شوید.
        </p>
      </div>

      <div ref={commentsRef}>
        <Comment
          comments={[
            {
              comment:
                "کلینیک جذابی بود با تجهیزات خیلی عالی..مدیر مجموعه دکتر خاتمی ارزیابی خیلی دقیقی با چند تا فرم انجام دادن.من فکر کردم اول باید گفتاردرمان بببینه و اصرار داشتم که حتما گفتار برم.ولی با توجه به صحبتهای دکتر خاتمی متوجه شدم مشکل پسرم مسائلی حسی و توجه هست که باعث شده گفتار ایجاد نشه.و کلاسهای گفتاردرمانی و کاردرمانی شروع کردم الان تقریبا چهار ماه که پسرم کلمه و حتی دو کلمه ای میگه و نسبت به قبل هر کسی میبینم متوجه میشه چقدر بهتر شده.از همه پرسنل تیم ژرفا متشکرم.",
            },
            { comment: "به صرفه" },
          ]}
        />
      </div>
    </div>
  );
};

export default Info;
