import Link from "next/link";
import Image from "next/image";
import { coursesData } from "../../data/courses";

export default function CourseDetails({ params }) {
  const course = coursesData.find((c) => c.id.toString() === params.id);

  if (!course) {
    return <div className="p-6 text-center text-red-500 text-lg">Course not found</div>;
  }

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
      {/* Course Image */}
      <div className="relative">
        <Image
          src={course.image}
          alt={course.title}
          width={800}         // Required
          height={400}        // Required
          className="w-full h-56 sm:h-64 md:h-80 object-cover rounded-2xl shadow-lg"
        />
        <div className="absolute top-4 right-4 bg-white text-gray-800 px-3 py-1 rounded-full text-sm shadow-md">
          {course.price}
        </div>
      </div>

      {/* Title & Description */}
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-6 text-gray-800 text-center md:text-left">
        {course.title}
      </h1>
      <p className="mt-4 text-base sm:text-lg text-gray-600 text-center md:text-left">
        {course.description}
      </p>

      {/* Info Section */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
        {[
          { label: "Duration", value: course.duration },
          { label: "New Batch", value: course.newBatchDate },
          { label: "Trainer", value: course.trainer },
          { label: "Price", value: course.price },
        ].map((item, index) => (
          <div key={index} className="bg-white p-4 rounded-lg shadow hover:shadow-lg text-center">
            <p className="text-gray-500 text-sm">{item.label}</p>
            <p className="font-semibold">{item.value}</p>
          </div>
        ))}
      </div>

      {/* What You'll Learn */}
      <div className="mt-10">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-gray-800 text-center md:text-left">
          What You'll Learn
        </h2>
        <div className="space-y-4">
          {course.concepts.map((concept, index) => (
            <div key={index} className="bg-gray-50 p-4 rounded-lg shadow">
              <h3 className="font-semibold text-lg mb-2">{concept.topic}</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-1">
                {concept.subtopics.map((sub, i) => (
                  <li key={i}>{sub}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Reviews Section */}
      <div className="mt-10">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 text-gray-800 text-center md:text-left">
          Student Reviews
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {course.reviews.map((review, index) => (
            <div
              key={index}
              className="p-4 bg-white rounded-lg shadow hover:shadow-lg transition"
            >
              <p className="font-semibold">{review.name}</p>
              <p className="text-gray-600 mt-1 text-sm sm:text-base">
                {review.feedback}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Enroll Button */}
      <div className="mt-8 text-center">
        <Link href="/enroll">
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
            Enroll
          </button>
        </Link>
      </div>
    </div>
  );
}
