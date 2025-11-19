import React, { useEffect, useState } from 'react'
import { useFieldArray, useForm } from 'react-hook-form';
import Navbar from './Navbar'
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod'
import axiosClient from '../utils/axiosClient';
import { useNavigate, useParams } from 'react-router';
import { 
  ArrowLeft, 
  Plus, 
  Trash2, 
  Code, 
  FileText, 
  Eye,
  EyeOff,
  CheckCircle,
  Languages,
  Save
} from 'lucide-react';

const problemSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  difficulty: z.enum(["easy", "medium", "hard"]),
  tags: z.enum(["array", "linkedlist", "graph", "dp", "math"]),
  description: z.string().min(1, 'Description is required'),
  visibleTestCases: z.array(
    z.object({
      input: z.string().min(1, 'Input is required'),
      output: z.string().min(1, 'Output is required'),
      explanation: z.string().min(1, 'Explanation is required')
    })
  ).min(1, 'At least one visible test case required'),
  hiddenTestCases: z.array(
    z.object({
      input: z.string().min(1, 'Input is required'),
      output: z.string().min(1, 'Output is required')
    })
  ).min(1, 'At least one hidden test case required'),
  startCode: z.array(
    z.object({
      language: z.enum(['C++', 'Java', 'JavaScript']),
      initialCode: z.string().min(1, 'Initial code is required')
    })
  ).length(3, 'All three languages required'),
  referenceSolution: z.array(
    z.object({
      language: z.enum(['C++', 'Java', 'JavaScript']),
      completeCode: z.string().min(1, 'Complete code is required')
    })
  ).length(3, 'All three languages required')
});

function EditProblem() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const options = ["easy", "medium", "hard"];
  const types = ["array", "linkedlist", "graph", "dp", "math"];
  const languages = ['C++', 'Java', 'JavaScript'];
  const navigate = useNavigate();

  const {
    register,
    control,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(problemSchema),
    defaultValues: {
      visibleTestCases: [{ input: '', output: '', explanation: '' }],
      hiddenTestCases: [{ input: '', output: '' }],
      startCode: languages.map(lang => ({ language: lang, initialCode: '' })),
      referenceSolution: languages.map(lang => ({ language: lang, completeCode: '' }))
    }
  });

  const fetchProblem = async () => {
    try {
      setLoading(true);
      const response = await axiosClient.get('/problem/' + id);
      const Data = response?.data?.getProblem;
      reset({
        title: Data.title,
        difficulty: Data.difficulty,
        tags: Data.tags,
        description: Data.description,
        visibleTestCases: Data.visibleTestCases,
        hiddenTestCases: Data.hiddenTestCases,
        startCode: Data.startCode,
        referenceSolution: Data.referenceSolution,
      });
    } catch (error) {
      console.log(error);
      alert('Failed to fetch problem data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProblem();
  }, [id]);

  const {
    fields: visibleFields,
    append: appendVisible,
    remove: removeVisible
  } = useFieldArray({
    control,
    name: 'visibleTestCases'
  });

  const {
    fields: hiddenFields,
    append: appendHidden,
    remove: removeHidden
  } = useFieldArray({
    control,
    name: 'hiddenTestCases'
  });

  const onSubmit = async (data) => {
    try {
      await axiosClient.put('/problem/update/' + id, data);
      alert('Problem updated successfully!');
      navigate('/admin');
    } catch (error) {
      alert(`Error: ${error.response?.data?.message || error.message}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <Navbar />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p className="text-white text-lg font-medium">Loading Problem...</p>
            <p className="text-gray-400 text-sm">Fetching problem data</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <Navbar />
      
      <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center space-x-4 mb-8">
          <button
            onClick={() => navigate(-1)}
            className="group p-3 bg-white/5 hover:bg-white/10 rounded-2xl transition-all duration-300 hover:scale-105 backdrop-blur-sm border border-white/10 hover:border-white/20 cursor-pointer"
          >
            <ArrowLeft className="w-6 h-6 text-white group-hover:text-blue-400 transition-colors" />
          </button>
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Edit Problem
            </h1>
            <p className="text-gray-400 mt-2">
              Update and modify your coding challenge
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
          {/* Basic Information */}
          <section className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
            <div className="flex items-center space-x-3 mb-8">
              <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-400" />
              </div>
              <h2 className="text-2xl font-bold text-white">Basic Information</h2>
            </div>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-200 mb-3">
                  Problem Title
                </label>
                <input
                  {...register('title')}
                  placeholder="Enter problem title..."
                  className={`w-full bg-gray-800/50 border ${
                    errors.title ? 'border-red-500' : 'border-gray-600'
                  } rounded-xl py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200`}
                />
                {errors.title && (
                  <span className="text-red-400 text-sm mt-2 block">
                    {errors.title.message}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-3">
                    Difficulty Level
                  </label>
                  <select
                    {...register('difficulty')}
                    className={`w-full bg-gray-800/50 border ${
                      errors.difficulty ? 'border-red-500' : 'border-gray-600'
                    } rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 cursor-pointer`}
                  >
                    {options.map(option => (
                      <option key={option} value={option} className="capitalize bg-gray-800 text-white">
                        {option.charAt(0).toUpperCase() + option.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-200 mb-3">
                    Problem Category
                  </label>
                  <select
                    {...register('tags')}
                    className={`w-full bg-gray-800/50 border ${
                      errors.tags ? 'border-red-500' : 'border-gray-600'
                    } rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 cursor-pointer`}
                  >
                    {types.map(option => (
                      <option key={option} value={option} className="capitalize bg-gray-800 text-white">
                        {option.charAt(0).toUpperCase() + option.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-200 mb-3">
                  Problem Description
                </label>
                <textarea
                  {...register('description')}
                  rows={6}
                  placeholder="Describe the problem statement, constraints, and requirements..."
                  className={`w-full bg-gray-800/50 border ${
                    errors.description ? 'border-red-500' : 'border-gray-600'
                  } rounded-xl py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none`}
                />
                {errors.description && (
                  <span className="text-red-400 text-sm mt-2 block">
                    {errors.description.message}
                  </span>
                )}
              </div>
            </div>
          </section>

          {/* Test Cases */}
          <section className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
            <div className="flex items-center space-x-3 mb-8">
              <Eye className="w-6 h-6 text-green-400" />
              <h2 className="text-2xl font-bold text-white">Test Cases</h2>
            </div>

            <div className="space-y-8">
              {/* Visible Test Cases */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Visible Test Cases</h3>
                    <p className="text-gray-400">Test cases visible to users during solving</p>
                  </div>
                  <button
                    onClick={() => appendVisible({ input: '', output: '', explanation: '' })}
                    type="button"
                    className="flex items-center space-x-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Test Case</span>
                  </button>
                </div>

                {errors.visibleTestCases && (
                  <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                    <span className="text-red-400 text-sm">
                      {errors.visibleTestCases.message}
                    </span>
                  </div>
                )}

                <div className="space-y-4">
                  {visibleFields.map((field, index) => (
                    <div key={field.id} className="bg-gray-800/30 rounded-xl p-6 border border-white/10">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-white">Test Case #{index + 1}</h4>
                        <button
                          onClick={() => removeVisible(index)}
                          type="button"
                          className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-all duration-200 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-200 mb-2">Input</label>
                          <textarea
                            {...register(`visibleTestCases.${index}.input`)}
                            placeholder="Enter test case input..."
                            className="w-full bg-gray-700/50 border border-gray-600 rounded-lg py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                            rows={3}
                          />
                          {errors.visibleTestCases?.[index]?.input && (
                            <span className="text-red-400 text-sm mt-1">{errors.visibleTestCases[index].input.message}</span>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-200 mb-2">Expected Output</label>
                          <textarea
                            {...register(`visibleTestCases.${index}.output`)}
                            placeholder="Enter expected output..."
                            className="w-full bg-gray-700/50 border border-gray-600 rounded-lg py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                            rows={3}
                          />
                          {errors.visibleTestCases?.[index]?.output && (
                            <span className="text-red-400 text-sm mt-1">{errors.visibleTestCases[index].output.message}</span>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-200 mb-2">Explanation</label>
                          <textarea
                            {...register(`visibleTestCases.${index}.explanation`)}
                            placeholder="Explain the test case..."
                            className="w-full bg-gray-700/50 border border-gray-600 rounded-lg py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                            rows={3}
                          />
                          {errors.visibleTestCases?.[index]?.explanation && (
                            <span className="text-red-400 text-sm mt-1">{errors.visibleTestCases[index].explanation.message}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hidden Test Cases */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Hidden Test Cases</h3>
                    <p className="text-gray-400">Test cases used for evaluation only</p>
                  </div>
                  <button
                    onClick={() => appendHidden({ input: '', output: '' })}
                    type="button"
                    className="flex items-center space-x-2 bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg transition-all duration-200 cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Test Case</span>
                  </button>
                </div>

                {errors.hiddenTestCases && (
                  <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                    <span className="text-red-400 text-sm">
                      {errors.hiddenTestCases.message}
                    </span>
                  </div>
                )}

                <div className="space-y-4">
                  {hiddenFields.map((field, index) => (
                    <div key={field.id} className="bg-gray-800/30 rounded-xl p-6 border border-white/10">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-white">Hidden Case #{index + 1}</h4>
                        <button
                          onClick={() => removeHidden(index)}
                          type="button"
                          className="p-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition-all duration-200 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-200 mb-2">Input</label>
                          <textarea
                            {...register(`hiddenTestCases.${index}.input`)}
                            placeholder="Enter hidden test case input..."
                            className="w-full bg-gray-700/50 border border-gray-600 rounded-lg py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                            rows={3}
                          />
                          {errors.hiddenTestCases?.[index]?.input && (
                            <span className="text-red-400 text-sm mt-1">{errors.hiddenTestCases[index].input.message}</span>
                          )}
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-200 mb-2">Expected Output</label>
                          <textarea
                            {...register(`hiddenTestCases.${index}.output`)}
                            placeholder="Enter expected output..."
                            className="w-full bg-gray-700/50 border border-gray-600 rounded-lg py-2 px-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                            rows={3}
                          />
                          {errors.hiddenTestCases?.[index]?.output && (
                            <span className="text-red-400 text-sm mt-1">{errors.hiddenTestCases[index].output.message}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Code Templates */}
          <section className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
            <div className="flex items-center space-x-3 mb-8">
              <Code className="w-6 h-6 text-yellow-400" />
              <h2 className="text-2xl font-bold text-white">Code Templates</h2>
            </div>

            <div className="space-y-8">
              {/* Starter Code */}
              <div>
                <h3 className="text-xl font-semibold text-white mb-6">Starter Code</h3>
                <div className="space-y-6">
                  {languages.map((language, index) => (
                    <div key={language} className="bg-gray-800/30 rounded-xl p-6 border border-white/10">
                      <div className="flex items-center space-x-2 mb-4">
                        <Languages className="w-5 h-5 text-yellow-400" />
                        <h4 className="font-semibold text-white">{language}</h4>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-200 mb-3">Initial Code Template</label>
                        <textarea
                          {...register(`startCode.${index}.initialCode`)}
                          placeholder={`Enter ${language} starter code...`}
                          className="w-full bg-gray-700/50 border border-gray-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none font-mono text-sm"
                          rows={8}
                        />
                        {errors.startCode?.[index]?.initialCode && (
                          <span className="text-red-400 text-sm mt-1">{errors.startCode[index].initialCode.message}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reference Solution */}
              <div>
                <h3 className="text-xl font-semibold text-white mb-6">Reference Solution</h3>
                <div className="space-y-6">
                  {languages.map((language, index) => (
                    <div key={language} className="bg-gray-800/30 rounded-xl p-6 border border-white/10">
                      <div className="flex items-center space-x-2 mb-4">
                        <CheckCircle className="w-5 h-5 text-green-400" />
                        <h4 className="font-semibold text-white">{language}</h4>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-200 mb-3">Complete Solution</label>
                        <textarea
                          {...register(`referenceSolution.${index}.completeCode`)}
                          placeholder={`Enter ${language} complete solution...`}
                          className="w-full bg-gray-700/50 border border-gray-600 rounded-lg py-3 px-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none font-mono text-sm"
                          rows={8}
                        />
                        {errors.referenceSolution?.[index]?.completeCode && (
                          <span className="text-red-400 text-sm mt-1">{errors.referenceSolution[index].completeCode.message}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Submit Button */}
          <div className="flex justify-center pt-8">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-12 py-4 rounded-xl font-bold text-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center space-x-3 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Updating Problem...</span>
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  <span>Update Problem</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProblem;