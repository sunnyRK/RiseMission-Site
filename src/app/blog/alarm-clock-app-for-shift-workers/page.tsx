import Link from "next/link";
import { BlogLayout } from "@/components/blog/blog-layout";
import { Answer, Callout, H2, H3, KeyTakeaways, Limits, Sources } from "@/components/blog/prose";
import { getPost } from "@/lib/blog";
import { pageMetadata, type QA } from "@/lib/seo";
import { FACTS, PRICING_COPY } from "@/lib/site";
import { appStoreHref } from "@/components/site/app-store-button";
import { SRC } from "@/lib/sources";

const post = getPost("alarm-clock-app-for-shift-workers");

export const metadata = pageMetadata({
  title: post.metaTitle ?? post.title,
  description: post.metaDescription ?? post.description,
  path: `/blog/${post.slug}`,
  type: "article",
  publishedTime: post.date,
  modifiedTime: post.updated,
});

const placement = "shift-work-alarm";

const FAQ: QA[] = [
  {
    q: "Which iPhone alarm clock app works for rotating shifts?",
    a: "Apple Clock is a good starting point for a changing rota. Use a separate labeled alarm for each usual start time. For a repeating weekly pattern, Health can pair bedtimes and wake times. Rise Mission adds a wake-up task if you routinely go back to bed.",
  },
  {
    q: "Can I set an iPhone alarm for every fourth day using Repeat?",
    a: "The standard Repeat control in Clock selects weekdays. A four-day rotation moves across weekdays, so a Monday repeat will miss your Friday start. For a changing pattern, check the next shift against your roster and arm the corresponding alarm before you sleep.",
  },
  {
    q: "What day should I set for a shift starting at 12:30 AM Tuesday?",
    a: "Use the day you need the alarm to ring. With 75 minutes for preparation and travel, a 12:30 AM Tuesday start means an 11:15 PM Monday alarm. Include both days in the label so the handover is easy to check.",
  },
  {
    q: "Will Silent mode mute my regular iPhone Clock alarm?",
    a: "Apple says a Clock alarm still sounds in Silent mode and Do Not Disturb. Check the sound and alarm volume separately. A daytime test with the phone locked is a good way to hear what your setup will actually do.",
  },
];

export default function Page() {
  return (
    <BlogLayout post={post} faq={FAQ}>
      <Answer>
        <strong>For rotating shifts, set the alarm for the day you need to wake up, even when your shift starts the following day.</strong>{" "}
        Use a labeled one-time iPhone alarm for an irregular rota. Reserve weekly repeats for shifts that stay on the
        same weekdays. Check your next alarm whenever a coworker swaps shifts with you.
      </Answer>
      <KeyTakeaways items={[
        "Count backward from when you need to be at your station. Include the walk from the car park or bus stop.",
        "Leave the repeat days blank for a one-off change. Check any existing sleep schedule separately.",
        "Give each alarm a job. A wake-up alarm, a backup and a reminder to leave should have different labels.",
      ]} />

      <H2>Work backward from the start of your shift</H2>
      <p>
        Imagine the early shift starts at 6 AM. Your bus takes 25 minutes. You set an alarm for 5:15, allowing 20
        minutes to get dressed and out of the house. On paper you’re on time. At the bus stop you remember the bus
        arrives at 5:30. Even if it arrived at 5:35, the last stop is still a walk from the staff entrance.
      </p>
      <p>
        Start with a time you can’t move. If the only useful bus leaves at 5:30, make that your deadline. Allow
        five minutes at the stop and ten minutes to walk there. Your front door needs to close behind you at 5:15.
        If getting ready takes 30 minutes, your alarm belongs at 4:45. That’s half an hour earlier than the first
        estimate, with exactly the same bus ride.
      </p>
      <Callout title="A label you can check at a glance">
        Try “Early · leave 5:15 · bus 5:30”. The clock already shows 4:45. Use the label for the two times you
        might otherwise have to look up while you’re getting dressed.
      </Callout>
      <p>
        For a drive with no fixed departure, subtract the whole trip, time to get ready and a margin for delays.
        Once you have a first estimate, time the trip from your front door to the place you actually start work.
        The ten minutes you spend finding parking, changing clothes or collecting keys count even if they never
        appear on the map.
      </p>

      <H2>Four example alarms for early, late and night shifts</H2>
      <p>
        Here’s a sample week using 75 minutes from waking to starting work. That allowance is just an example.
        Substitute your own times and calculate each row separately. The late bus might take a different route,
        and a handover could be longer on the first day of a new rotation.
      </p>
      <table>
        <thead><tr><th>Shift starts</th><th>Alarm rings</th><th>Suggested label</th></tr></thead>
        <tbody>
          <tr><td>Monday 6:00 AM</td><td>Monday 4:45 AM</td><td>Early · bus 5:30 AM</td></tr>
          <tr><td>Wednesday 2:00 PM</td><td>Wednesday 12:45 PM</td><td>Late · leave 1:15 PM</td></tr>
          <tr><td>Friday 10:00 PM</td><td>Friday 8:45 PM</td><td>Night · leave 9:15 PM</td></tr>
          <tr><td>Sunday 12:30 AM</td><td>Saturday 11:15 PM</td><td>Sat night · Sunday 00:30 start</td></tr>
        </tbody>
      </table>
      <p>
        The last row is the one to check twice. A shift that starts half an hour after midnight on Sunday can be
        called “Saturday night” by your team and “Sunday” by the scheduling app. Write the start date and time
        together before doing the subtraction. If the result crosses midnight, the alarm moves back a calendar day.
        Setting it for Sunday at 11:15 PM would put you a full day late.
      </p>
      <p>
        There’s another trap in the second row. A noon alarm uses PM. If you prefer the 24-hour clock, read the
        four results as 04:45, 12:45, 20:45 and 23:15. Read the date aloud with the last one. Seeing 23:15 by
        itself is no help if the wrong day is selected.
      </p>

      <H2>When should you use Repeat on iPhone?</H2>
      <H3>The same days every week</H3>
      <p>
        If every Monday and Tuesday starts at six, create one early alarm in Clock. Tap Alarms, tap the plus
        button, set the time and select Monday and Tuesday under Repeat. Give it a label, choose a sound, set
        your snooze preference and save. Make a second alarm if every Thursday starts later. Apple’s{" "}
        <a href={SRC.repeat.href}>guide to repeating alarms</a> explains how the weekday selector works.
      </p>
      <p>
        Want a planned bedtime as well? You can create separate schedules in{" "}
        <a href={SRC.schedules.href}>Health</a> for different sets of days. Each schedule has its own alarm switch.
        If you use Clock for the ring and Health for the evening plan, review those switches. Turning off a regular
        Clock alarm leaves the Health schedule intact. That’s often the missing step when a day off starts with a
        familiar sound.
      </p>
      <H3>Four days on, four days off</H3>
      <p>
        Assume your first block runs Monday through Thursday. After Friday through Monday off, your next block
        starts on Tuesday. The block after that starts on Wednesday. Selecting Monday through Thursday in a weekly
        repeat gets the first week right, wakes you on the following Monday off and misses the next Friday on duty.
      </p>
      <p>
        For this pattern, keep the roster as the source of dates. Keep an early and a late preset in Clock with
        Repeat set to Never. Before each sleep period, enable only the alarm that should ring next and check that
        the next occurrence is the one you want. The standard Clock time picker doesn’t ask which week you mean.
        If you need to load a month in advance, look for a scheduling tool that explicitly supports your cycle length
        and lets you inspect the resulting calendar.
      </p>
      <H3>A single extra shift</H3>
      <p>
        Say you normally wake at seven on Thursday, but this Thursday you’re covering the opening shift.
        Set a one-off early alarm and decide what should happen to the regular seven o’clock ring. You may be at
        work by then. For a Health schedule you can change just the next wake-up. If you disable a weekly Clock
        alarm, leave yourself a reminder to switch it back on for next Thursday.
      </p>

      <H2>What to do when a shift changes at the last minute</H2>
      <p>
        Suppose you swap Wednesday afternoon for Friday night. A common mistake is to change only the time on the
        Wednesday alarm. If its repeat setting still says Wednesday, you’ve just created a Wednesday night alarm.
        I’d handle the swap in this order, while the roster is still open.
      </p>
      <ol>
        <li><strong>Write down the replacement start.</strong> In the example, Friday at 10 PM means a Friday
          8:45 PM wake-up. Check the route home and back to work before reusing the usual allowance.</li>
        <li><strong>Find the outgoing alarm.</strong> Look at the label and selected days. Remove the single
          Wednesday occurrence or adjust the schedule that owns it. Check for a separate backup too.</li>
        <li><strong>Set the replacement.</strong> If you’re doing the swap several days ahead and using ordinary
          one-time alarms, put a reminder on the roster to arm the correct alarm before the relevant sleep.</li>
        <li><strong>Read back the next two starts.</strong> This catches the case where editing a shared repeat fixed
          Friday and quietly changed the following week too.</li>
      </ol>

      <H2>What if you hear the alarm but go back to bed?</H2>
      <p>
        First check how much room you have for snoozing. With a 4:45 alarm and a 5:15 departure, two five-minute
        snoozes leave 20 minutes to get ready. If packing lunch takes ten minutes, that leaves ten for everything
        else. Try the <Link href="/snooze-calculator">snooze calculator</Link> with your own intervals. For this
        decision, the useful number is how many minutes disappear before you leave.
      </p>
      <p>
        If the time is right and you still dismiss the alarm in bed, try moving the phone to the dresser. If
        that gets you standing but you climb straight back in, give yourself a destination. Put your work bag by
        the kitchen door and make checking its contents your first task.
      </p>
      <p>
        I build <Link href="/">Rise Mission</Link>, an iPhone alarm clock app that lets you tie that first task to
        an alarm. You could put a QR code next to the work bag, for example. For a different bedroom or a hotel,
        a <Link href="/blog/step-alarm-clock">step-counting challenge</Link> can travel with you. If your partner
        is asleep, try Memory or Typing. Neither requires speaking, although the alarm itself still makes sound.
      </p>
      <p>
        {FACTS.systemStop} {FACTS.minIOS} {PRICING_COPY.short}. Check{" "}
        <a href={appStoreHref(placement)} data-cta={placement}>Rise Mission on the App Store</a> if a task would
        help. The app won’t import your rota. You still need to set the time and check your days.
      </p>

      <H2>How to test a daytime alarm before a night shift</H2>
      <p>
        Try the setup when you have a few minutes to spare. Use the same room, charging spot and Focus setting
        you’ll use during the day. Set a temporary Clock alarm a couple of minutes ahead, give it a distinct label
        and lock the phone. Listen from the bed. If the tone is too quiet, follow{" "}
        <a href={SRC.clock.href}>Apple’s volume instructions</a> for your iOS version. A sound set to None needs
        changing even if the volume slider is high.
      </p>
      <p>
        Don’t assume headphones will keep the sound private. Apple says Clock can also sound through the phone
        speaker when headphones are connected. If you share the room, agree on a test time and check what the other
        person hears. For a ring that never comes, use this{" "}
        <Link href="/blog/iphone-alarm-not-going-off">iPhone alarm troubleshooting checklist</Link> before
        changing your whole schedule.
      </p>
      <p>
        If you use Rise Mission, allow alarm access and try Test Alarm. {FACTS.testAlarm} Try the actual challenge
        with the curtains closed. For a camera task, confirm you can see the code or fit in the frame. Practice
        the backup once. After the test, open the real alarm again and compare the displayed time with your roster.
      </p>
      <Callout title="One last check before you put the phone down">
        Read these four things together. Which day is it? When do I start? When do I leave? Which alarm will
        ring next? If you have a second alarm, give it a separate label and check that it still leaves enough time
        to get ready. Remove any temporary test alarm.
      </Callout>
      <Limits>
        This is a scheduling example. It doesn’t prescribe when or how long to sleep, assess fatigue or guarantee
        that an alarm will wake you. If your shift depends on a wake-up call, keep a tested backup while you check
        a new device or app. A second alarm on the same phone shares the same battery.
      </Limits>
      <Sources items={[SRC.clock, SRC.repeat, SRC.schedules, SRC.alarmKit]} />
    </BlogLayout>
  );
}
