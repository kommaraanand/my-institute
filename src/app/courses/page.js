import { coursesData } from "../data/courses";
import Link from "next/link";
import Image from "next/image";

export default function CoursesPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
        All Courses
      </h1>

      {/* Wrapper for Scroll on Mobile */}
      <div className="block md:hidden overflow-x-auto pb-4">
        <div className="flex gap-4 min-w-max">
          {coursesData.map((course) => (
            <div
              key={course.id}
              className="w-72 flex-shrink-0 border rounded-lg shadow-md p-4 bg-white hover:shadow-lg transition"
            >
              <Image
                src={course.image}
                alt={course.title}
                width={400}          // Required for next/image
                height={160}         // Adjust to match aspect ratio
                className="w-full h-40 object-cover rounded-md mb-4"
              />
              <h2 className="text-lg font-semibold mb-2">{course.title}</h2>
              <p className="text-gray-600 text-sm">{course.description}</p>
              <div className="mt-4 flex justify-between">
                <Link href={`/coursedetails/${course.id}`}>
                  <button className="px-3 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
                    Details
                  </button>
                </Link>
                <button className="px-3 py-2 bg-green-500 text-white rounded-md hover:bg-green-600">
                  Enroll
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grid for Tablet & Desktop */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
        {coursesData.map((course) => (
          <div
            key={course.id}
            className="border rounded-lg shadow-md p-4 flex flex-col justify-between bg-white hover:shadow-lg transition"
          >
            <Image
              src={course.image}
              alt={course.title}
              width={400}          // Required for next/image
              height={160}         // Adjust to match aspect ratio
              className="w-full h-40 object-cover rounded-md mb-4"
            />
            <h2 className="text-lg sm:text-xl font-semibold mb-2">
              {course.title}
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              {course.description}
            </p>
            <div className="mt-4 flex flex-col sm:flex-row justify-between gap-2">
              <Link href={`/coursedetails/${course.id}`}>
                <button className="w-full sm:w-auto px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition">
                  More details
                </button>
              </Link>
              <Link href="/enroll">
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
                  Enroll
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
