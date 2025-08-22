"use client";
import Link from "next/link";
import { coursesData } from "./data/courses";

export default function Home() {
  const homeCourses = coursesData.slice(0, 4);

  return (
    <main className="p-4 sm:p-6 lg:p-8">
      {/* Welcome Section */}
      <section className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">
          Welcome to Our Coaching Institute
        </h1>
        <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto px-2">
          Learn from expert trainers and take your skills to the next level.
          Explore our wide range of courses below.
        </p>
      </section>

      {/* Courses Section */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        {homeCourses.map((course) => (
          <div
            key={course.id}
            className="bg-white shadow-lg rounded-xl p-6 border border-gray-200 hover:shadow-xl transition"
          >
            <h2 className="text-lg sm:text-xl font-semibold mb-2">{course.title}</h2>
            <p className="text-gray-600 mb-1 text-sm sm:text-base">
              Duration: {course.duration}
            </p>
            <p className="text-gray-600 mb-4 text-sm sm:text-base">
              Next Batch: {course.newBatchDate}
            </p>

            <div className="flex flex-col sm:flex-row sm:justify-between gap-3">
              <Link
                href={`/coursedetails/${course.id}`}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-center hover:bg-blue-700 transition"
              >
                More Details
              </Link>
              <Link href="/enroll">
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                  Enroll
                </button>
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* View More Button */}
      <div className="text-center">
        <Link
          href="/courses"
          className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-gray-900 transition inline-block"
        >
          View More Courses
        </Link>
      </div>
    </main>
  );
}



