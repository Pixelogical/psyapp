import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ThumbsUp, ThumbsDown, EllipsisVertical, Dot } from "lucide-react";

const Comment = ({ comments }) => {
  return (
    <div className="border-t-6 border-base-300">
      <div class="break-words py-3">
        <div class="flex items-center grow">
          <p class="grow text-h5">
            <span class="relative">امتیاز و دیدگاه کاربران</span>
          </p>
        </div>
        <div class="mt-2 w-12 bg-primary h-1"></div>
      </div>

      <div className="flex p-5">
        <div className="flex-1/4 content-center p-3">
          <div className="flex items-center">
            <p className="text-2xl ml-1 leading-none">۴.۴</p>
            <p className="text-xs"> از ۵ </p>
          </div>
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
          <button class="btn btn-info relative flex items-center user-select-none w-full mt-2 text-button-2">
            <div class="flex items-center justify-center relative grow">
              ثبت دیدگاه
            </div>
          </button>
        </div>
        <div className="flex-3/4 mr-3">
          <fieldset className="fieldset">
            {/* <legend className="fieldset-legend">Your bio</legend> */}
            <textarea
              className="textarea bg-base-200 h-24 w-full"
              placeholder="دیدگاه درباره فلان فلانی"></textarea>
            <div className="label pr-3">
              شما هم درباره این درمانگر دیدگاه ثبت کنید
            </div>
          </fieldset>
        </div>
      </div>

      {comments.map((comment, index) => (
        <article
          key={index}
          class="py-3 text-xs lg:mt-0 flex items-start border-t-1 border-neutral-400">
          <div class="ml-2 mt-1 lg:mt-2 styles_pdpCommentRate__aFPw2">
            <div class="p-1 rounded-md font-bold text-neutral-000 flex justify-center items-center px-3 text-base-100 bg-green-600">
              ۵.۰
            </div>
          </div>
          <div class="w-full mt-1 flex justify-between">
            <div class="w-full">
              <div class="flex items-start w-full mt-1">
                <div class="grow">
                  <div>
                    <div class="flex items-center pb-3 border-b-1 border-neutral-300">
                      <p class="text-caption text-neutral-400 inline">
                        ۸ مرداد ۱۴۰۴
                      </p>
                      <Dot className="text-neutral-400" />
                      <p class="text-caption text-neutral-400 inline">
                        حسین سخاوتی
                      </p>
                      <div class="badge text-xs inline-flex items-center mr-2 text-tag-success bg-tag-base">
                        <p class="inline-block font-bold">ویزیت شده</p>
                      </div>
                    </div>
                    <div class="flex items-center">
                      <div class="pt-6 text-body-2"></div>
                    </div>
                  </div>
                  <p class="text-body-1 text-neutral-900 mb-1 pt-3 break-words">
                    {comment.comment}
                  </p>
                  <div class="flex items-center pt-3 text-neutral-500 lg:justify-end">
                    <p class="text-body-2 lg:ml-10">آیا این دیدگاه مفید بود؟</p>
                    <div class="mr-auto lg:mr-0 flex items-center">
                      <button
                        class="relative flex items-center user-select-none px-2 text-button-2 cursor-pointer rounded-medium text-neutral-400"
                        data-cro-id="pdp-comment-like">
                        <div class="flex items-center justify-center relative grow">
                          <p>۰</p>
                          <div class="flex mr-1 text-neutral-400">
                            <ThumbsUp size={18} />
                          </div>
                        </div>
                      </button>
                      <button
                        class="relative flex items-center user-select-none px-2 text-button-2 cursor-pointer rounded-medium text-neutral-400"
                        data-cro-id="pdp-comment-dislike">
                        <div class="flex items-center justify-center relative grow">
                          <p>۰</p>
                          <div class="flex mr-1 text-neutral-400">
                            <ThumbsDown size={18} />
                          </div>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="mr-auto pt-1">
              <div>
                <button type="button" className="cursor-pointer">
                  <EllipsisVertical className="text-neutral-500" />
                </button>
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

export default Comment;
