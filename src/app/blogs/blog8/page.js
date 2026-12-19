import Link from "next/link";
import ArrowBtn from "@/components/homepage/arrowbtn";

export default function Blog8() {
  return (
    <>
      <div className="flex sm:mt-[10vh] flex-col p-2 md:px-10">
        <div className="relative bg-[#86C5C5] w-full md:w-4/5 max-w-[1200px] p-2 md:p-5 border-[10px] border-[#0A2B2B] mx-auto">
          
          {/* Centered Title */}
          <div className="font-heading text-[#0A2B2B] font-extrabold pt-2 sm:text-5xl text-3xl text-firefly text-center mt-5 mb-8 sm:mt-14 sm:mb-5">
            What can silence express that words cannot?
          </div>
          
          <div className="flex flex-col items-center justify-center">
            <div className="flex justify-center w-auto md:w-1/2 gap-8 mx-auto md:mx-32">
              <img
                src="/blog/Blog8/blog8-poster-img.png"
                alt="Blog Poster"
                className="w-auto md:w-2/3 h-auto border-[5px] border-firefly"
              />
            </div>
            <div className="font-body text-[20px] text-firefly flex flex-col items-center px-4 pt-8 text-center">
              <p className="text-firefly">Author: Rimisha Gupta</p>
            </div>
          </div>

          <div className="text-justify font-body text-[17px] text-firefly p-8 pl-[10px] pr-[10px] pt-[0px] pb-[30px]">
            <article className="max-w-4xl mx-auto md:p-5">
              <h3 className="text-xl font-bold font-heading py-2 mt-0 text-left">
                Rethinking Silence and Strength
              </h3>
              <p className="mb-4">
                 Silence is a virtue of a coward, they say...Perhaps we have the situation reversed. We seem to believe that talking is strength and silence is weakness. We think that the most talkative is the one who carries the greatest power. Perhaps it is the silent one who carries the most strength?
              </p>

              {/* 1st image centre (Silence is the best Answer) */}
              <div className="flex justify-center w-full md:w-1/3 mx-auto mb-5">
                <img
                  src="/blog/Blog8/Blog8-content-1.png"
                  className=" border-[5px] border-[#0A2B2B]"
                  alt="Silence is the best Answer"
                />
              </div>

              <p className="mb-4">
                 Silence is not only the absence of communication but rather can represent a communication unto itself. It can express discomfort, misunderstanding, confidence, sadness, respect, disagreement, or simply the choice to refrain. Its meaning can change depending on the context, who, what, and when it is used in.              
              </p>
              <p className="mb-4">
                 There are times when we feel the need to speak just so that we won't be misunderstood or simply just to be heard. We speak because we are afraid of being judged, and sometimes, in those moments, the silent response is the bravest one. The silence tells the world that the speaker does not feel the need to talk just for the sake of others. There is a certain confidence that comes from knowing that one doesn't need to have something to say in order to say something.
              </p>

              {/* image 2 in jpg centre (Rethinking Silence and Strength still) */}
              <div className="flex justify-center mb-4">
                <img
                  src="/blog/Blog8/Blog8-content-2.png"
                  className="border-[5px] border-[#0A2B2B]"
                  alt="Rethinking Silence and Strength still"
                />
              </div>

              <h3 className="text-xl font-bold font-heading py-4 mt-4 text-left">
                The Psychology Behind Silence
              </h3>

              <p className="mb-4">
                The science of psychology offers some insight into the reasoning behind the value of silence. Research has shown that in cases of self-control, the act of resisting an urge to react can assist in making choices. Silence allows for a pause between stimulus and response. This allows for reflection, contemplation, the cooling of emotions, and the ability to process information. A break in the conversation doesn't necessarily mean that there isn't anything to say. Sometimes, it can mean that the speaker is reflecting, listening (yes, listening) to what is being said, or simply allowing for space.
              </p>
            
              <p className="mb-4">
                In relationships, silence can oftentimes say more than what is actually needed to be said. People who share a deep bond with each other can sometimes become comfortable enough with each other to be silent together. It is a choice that people make to be able to stand together in a sort of quiet understanding.
              </p>

              <h3 className="text-xl font-bold font-heading py-4 mt-4 text-left">
                When Actions Speak Louder Than Words
              </h3>

              <p className="mb-4">
                There is also truth in action. The more one talks, the more room there is to talk about things that aren't really done. We often make claims, promises, boasts, declarations, proclamations, and announcements of what is supposedly going to happen, but oftentimes those claims never materialize. When they don't, we find ourselves having to defend, justify, rationalize, or simply apologize for not fulfilling what we once promised. Silence makes room for actions to speak for themselves. Sometimes, it is better to simply do what needs to be done and allow the action to be louder than words.
              </p>

              <h3 className="text-xl font-bold font-heading py-4 mt-4 text-left">
                The Power of the Quiet Observer
              </h3>

              {/* image 3 in jpg left (The Power of the Quiet Observer) */}
              <div className="float-left w-full md:w-[50%] mr-6 mb-3">
                <img
                  src="/blog/Blog8/Blog8-content-3.png"
                  className="w-full h-auto border-[5px] border-[#0A2B2B]"
                  alt="The Power of the Quiet Observer"
                />
              </div>
              <p className="mb-4">
                There is power in being silent. It can mean a number of different things. While it can also mean fear, indecisiveness, and cowardice, there is also a different power in being the quiet observer.
              </p>
              <p className="mb-4">
                While others are talking, perhaps the more intelligent choice is being made by someone who listens. While other people are talking, the silent person is learning. The listener is seeing things others don't see and, in some cases, hearing things that others don't want to hear.
              </p>

              <p className="mb-4">
                The question we shouldn't ask is, "Why is this person silent?" but rather, "What does this silence mean?"
              </p>
              <p className="mb-4">
                While words convey what a person wants to say, silence conveys the restraint of what a person will say. Sometimes, it's not that a person can't say anything. Sometimes, it's the choice to refrain from speaking. Sometimes, it's not that a person can't say something, but rather that they will say something. The choice to do nothing is sometimes the most powerful statement of all.
              </p>

              

            </article>

            <div className="flex flex-col items-center w-full">
              <div className="flex">
                <ArrowBtn text="Back" path={`/blogs`} />
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </>
  );
}