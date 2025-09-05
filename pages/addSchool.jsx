import { useForm } from "react-hook-form";
import { useState } from "react";

export default function AddSchool() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [message, setMessage] = useState("");

  const onSubmit = async (data) => {
    const formData = new FormData();
    Object.keys(data).forEach((key) => {
      if (key === "image") {
        formData.append("image", data.image[0]);
      } else {
        formData.append(key, data[key]);
      }
    });

    try {
      const res = await fetch("/api/addSchool", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();
      setMessage(result.message || "Something went wrong");
    } catch (err) {
      setMessage("Error submitting form: " + err.message);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-purple-400">
      <div className="bg-white shadow-lg rounded-2xl p-10 flex w-full max-w-4xl">
        
        {/* Left Side Image */}
        <div className="hidden md:flex flex-1 items-center justify-center">
          <img
            src="https://img.freepik.com/free-vector/school-building-with-kids-scene_24640-46310.jpg?semt=ais_hybrid&w=740&q=80"  // ✅ Your uploaded image in /public
            alt="School Building"
            className="w-80 h-80 object-cover rounded-xl shadow-md"
          />
        </div>

        {/* Right Side Form */}
        <div className="flex-1">
          <h2 className="text-3xl font-bold mb-6 text-blue-600">Add School</h2>

          <form onSubmit={handleSubmit(onSubmit)} encType="multipart/form-data" className="space-y-4">

            {/* Name */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">School Name</label>
              <input
                className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-purple-400"
                {...register("name", { required: "Name is required" })}
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
            </div>

            {/* Address */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">Address</label>
              <input
                className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-purple-400"
                {...register("address", { required: "Address is required" })}
              />
              {errors.address && <p className="text-red-500 text-sm">{errors.address.message}</p>}
            </div>

            {/* City + State */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-medium mb-1">City</label>
                <input
                  className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-purple-400"
                  {...register("city", { required: "City is required" })}
                />
                {errors.city && <p className="text-red-500 text-sm">{errors.city.message}</p>}
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-1">State</label>
                <input
                  className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-purple-400"
                  {...register("state", { required: "State is required" })}
                />
                {errors.state && <p className="text-red-500 text-sm">{errors.state.message}</p>}
              </div>
            </div>

            {/* Contact */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">Contact Number</label>
              <input
                className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-purple-400"
                {...register("contact", {
                  required: "Contact number is required",
                  pattern: {
                    value: /^[0-9]{10}$/,
                    message: "Contact number must be exactly 10 digits",
                  },
                })}
              />
              {errors.contact && <p className="text-red-500 text-sm">{errors.contact.message}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">Email</label>
              <input
                className="w-full p-3 border rounded-lg bg-gray-50 focus:ring-2 focus:ring-purple-400"
                {...register("email_id", {
                  required: "Email required",
                  pattern: { value: /^\S+@\S+$/i, message: "Invalid email" }
                })}
              />
              {errors.email_id && <p className="text-red-500 text-sm">{errors.email_id.message}</p>}
            </div>

            {/* Image */}
            <div>
              <label className="block text-gray-700 font-medium mb-1">School Image</label>
              <input
                type="file"
                className="w-full p-3 border rounded-lg bg-gray-50"
                {...register("image", { required: "Image is required" })}
              />
              {errors.image && <p className="text-red-500 text-sm">{errors.image.message}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-purple-500 hover:bg-purple-600 text-white py-3 rounded-lg font-semibold transition"
            >
              Submit
            </button>
          </form>

          {/* Success / Error Message */}
          {message && <p className="mt-4 text-green-600 font-medium">{message}</p>}
        </div>
      </div>
    </div>
  );
}
