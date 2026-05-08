import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaCalculator, FaRupeeSign, FaChartPie, FaChartBar, FaDownload, FaFilePdf } from 'react-icons/fa';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const BudgetCalculator = () => {
  const [budgetData, setBudgetData] = useState({
    totalBudget: '',
    eventType: 'wedding',
    guestCount: '',
    venueCost: '',
    foodCost: '',
    decorationCost: '',
    entertainmentCost: '',
    miscellaneousCost: ''
  });

  const [calculations, setCalculations] = useState(null);
  const [aiRecommendations, setAiRecommendations] = useState([]);
  const pdfRef = useRef();

  const eventTypes = [
    { value: 'wedding', label: 'Wedding' },
    { value: 'birthday', label: 'Birthday Party' },
    { value: 'corporate', label: 'Corporate Event' },
    { value: 'anniversary', label: 'Anniversary' },
    { value: 'baby-shower', label: 'Baby Shower' }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setBudgetData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateBudget = () => {
    const total = parseFloat(budgetData.totalBudget) || 0;
    const venue = parseFloat(budgetData.venueCost) || 0;
    const food = parseFloat(budgetData.foodCost) || 0;
    const decoration = parseFloat(budgetData.decorationCost) || 0;
    const entertainment = parseFloat(budgetData.entertainmentCost) || 0;
    const miscellaneous = parseFloat(budgetData.miscellaneousCost) || 0;

    const calculatedTotal = venue + food + decoration + entertainment + miscellaneous;
    const remaining = total - calculatedTotal;

    const breakdown = [
      { name: 'Venue', value: venue, color: '#8b5cf6' },
      { name: 'Food', value: food, color: '#06b6d4' },
      { name: 'Decorations', value: decoration, color: '#ec4899' },
      { name: 'Entertainment', value: entertainment, color: '#10b981' },
      { name: 'Miscellaneous', value: miscellaneous, color: '#f59e0b' }
    ].filter(item => item.value > 0);

    setCalculations({
      total: calculatedTotal,
      remaining,
      breakdown
    });

    // Mock AI recommendations
    setAiRecommendations([
      `For a ${budgetData.eventType} with ${budgetData.guestCount || 'your'} guests, your budget allocation looks ${remaining >= 0 ? 'balanced' : 'over budget'}.`,
      remaining < 0 ? 'Consider reducing costs in entertainment or miscellaneous categories.' : 'Great budget planning! You have some buffer for unexpected expenses.',
      'Based on similar events, you might want to allocate more to food quality for better guest satisfaction.',
      'Consider seasonal decorations to reduce costs while maintaining elegance.'
    ]);
  };

  const autoCalculate = () => {
    const total = parseFloat(budgetData.totalBudget) || 0;
    if (total > 0) {
      // Standard budget breakdown percentages
      const venuePercent = 0.4;
      const foodPercent = 0.3;
      const decorationPercent = 0.15;
      const entertainmentPercent = 0.1;
      const miscellaneousPercent = 0.05;

      setBudgetData(prev => ({
        ...prev,
        venueCost: (total * venuePercent).toFixed(0),
        foodCost: (total * foodPercent).toFixed(0),
        decorationCost: (total * decorationPercent).toFixed(0),
        entertainmentCost: (total * entertainmentPercent).toFixed(0),
        miscellaneousCost: (total * miscellaneousPercent).toFixed(0)
      }));
    }
  };

  const formatAmount = (value) => {
    const number = Number(value);
    if (Number.isNaN(number)) return '0';
    return number % 1 === 0 ? String(number) : number.toFixed(2).replace(/\.00$/, '');
  };

  const generatePDF = async () => {
    try {
      if (!calculations) {
        alert('Please calculate your budget first!');
        return;
      }

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      let yPosition = 20;
      const pageHeight = pdf.internal.pageSize.getHeight();
      const pageWidth = pdf.internal.pageSize.getWidth();
      const margin = 15;
      const contentWidth = pageWidth - 2 * margin;

      // Helper function to add text
      const addText = (text, fontSize = 12, color = [31, 41, 55], bold = false) => {
        pdf.setFontSize(fontSize);
        pdf.setTextColor(...color);
        if (bold) pdf.setFont(undefined, 'bold');
        else pdf.setFont(undefined, 'normal');
        
        const lines = pdf.splitTextToSize(text, contentWidth);
        pdf.text(lines, margin, yPosition);
        yPosition += (lines.length * fontSize) / 2.5 + 3;

        if (yPosition > pageHeight - 15) {
          pdf.addPage();
          yPosition = 20;
        }
      };

      // Title
      pdf.setFontSize(20);
      pdf.setTextColor(124, 58, 237);
      pdf.setFont(undefined, 'bold');
      pdf.text('EventAura AI - Budget Report', margin, yPosition);
      yPosition += 10;

      // Date
      addText(`Generated on ${new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}`, 10, [102, 102, 102]);
      yPosition += 5;

      // Event Details Section
      pdf.setDrawColor(124, 58, 237);
      pdf.rect(margin, yPosition - 2, contentWidth, 35);
      yPosition += 3;
      
      addText('EVENT DETAILS', 12, [31, 41, 55], true);
      addText(`Event Type: ${budgetData.eventType.charAt(0).toUpperCase() + budgetData.eventType.slice(1).replace('-', ' ')}`, 11);
      addText(`Number of Guests: ${budgetData.guestCount || 'N/A'}`, 11);
      yPosition += 5;

      // Budget Summary Section
      pdf.setDrawColor(22, 163, 74);
      pdf.rect(margin, yPosition - 2, contentWidth, 30);
      yPosition += 3;
      
      addText('BUDGET SUMMARY', 12, [31, 41, 55], true);
      addText(`Total Budget Allocated: ${formatAmount(calculations.total)}`, 11, [22, 163, 74], true);
      const remainingColor = calculations.remaining >= 0 ? [22, 163, 74] : [220, 38, 38];
      addText(`Remaining Budget: ${formatAmount(Math.abs(calculations.remaining))}`, 11, remainingColor);
      yPosition += 5;

      // Cost Breakdown Section
      addText('COST BREAKDOWN', 12, [31, 41, 55], true);
      yPosition += 3;

      // Table header
      pdf.setFillColor(124, 58, 237);
      pdf.setTextColor(255, 255, 255);
      pdf.setFont(undefined, 'bold');
      pdf.rect(margin, yPosition - 5, contentWidth, 7, 'F');
      pdf.text('Category', margin + 2, yPosition);
      pdf.text('Amount', margin + contentWidth / 2, yPosition);
      pdf.text('Percentage', margin + (contentWidth * 3) / 4, yPosition);
      yPosition += 8;

      // Table rows
      pdf.setTextColor(31, 41, 55);
      pdf.setFont(undefined, 'normal');
      calculations.breakdown.forEach((item, index) => {
        if (yPosition > pageHeight - 20) {
          pdf.addPage();
          yPosition = 20;
        }
        
        pdf.setFillColor(index % 2 === 0 ? 249 : 255, index % 2 === 0 ? 250 : 255, index % 2 === 0 ? 251 : 255);
        pdf.rect(margin, yPosition - 5, contentWidth, 6, 'F');
        pdf.text(item.name, margin + 2, yPosition);
        pdf.text(formatAmount(item.value), margin + contentWidth / 2, yPosition);
        pdf.text(`${((item.value / calculations.total) * 100).toFixed(1)}%`, margin + (contentWidth * 3) / 4, yPosition);
        yPosition += 7;
      });

      yPosition += 5;

      // AI Recommendations Section
      if (aiRecommendations.length > 0) {
        if (yPosition > pageHeight - 40) {
          pdf.addPage();
          yPosition = 20;
        }

        addText('AI RECOMMENDATIONS', 12, [31, 41, 55], true);
        aiRecommendations.forEach((rec, index) => {
          if (yPosition > pageHeight - 15) {
            pdf.addPage();
            yPosition = 20;
          }
          addText(`${index + 1}. ${rec}`, 10);
        });
      }

      // Footer
      yPosition += 5;
      if (yPosition > pageHeight - 15) {
        pdf.addPage();
        yPosition = 20;
      }

      pdf.setDrawColor(229, 231, 235);
      pdf.line(margin, yPosition, margin + contentWidth, yPosition);
      yPosition += 5;

      pdf.setFontSize(9);
      pdf.setTextColor(102, 102, 102);
      pdf.text('This budget report was generated by EventAura AI | www.eventaura.com', margin, yPosition);
      yPosition += 5;
      pdf.text('Please review and adjust costs based on your specific requirements and local market rates.', margin, yPosition);

      // Save the PDF
      pdf.save(`EventAura-Budget-${budgetData.eventType}-${new Date().getTime()}.pdf`);
      alert('✅ Budget report downloaded successfully!');
    } catch (error) {
      console.error('PDF Generation Error:', error);
      alert('❌ Error generating PDF. Please try again.');
    }
  };

  useEffect(() => {
    if (budgetData.totalBudget || budgetData.venueCost || budgetData.foodCost ||
        budgetData.decorationCost || budgetData.entertainmentCost || budgetData.miscellaneousCost) {
      calculateBudget();
    }
  }, [budgetData]);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Budget Calculator</h1>
          <p className="text-gray-600">
            Plan your event budget with intelligent cost estimation and AI-powered recommendations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Budget Input Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-lg shadow-lg p-6"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <FaCalculator className="mr-2 text-purple-600" />
              Budget Details
            </h2>

            <div className="space-y-4">
              {/* Event Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Event Type
                </label>
                <select
                  name="eventType"
                  value={budgetData.eventType}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  {eventTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>

              {/* Total Budget */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Total Budget (₹)
                </label>
                <input
                  type="number"
                  name="totalBudget"
                  value={budgetData.totalBudget}
                  onChange={handleInputChange}
                  placeholder="Enter total budget"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Guest Count */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Number of Guests
                </label>
                <input
                  type="number"
                  name="guestCount"
                  value={budgetData.guestCount}
                  onChange={handleInputChange}
                  placeholder="Enter guest count"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Auto Calculate Button */}
              <button
                onClick={autoCalculate}
                disabled={!budgetData.totalBudget}
                className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Auto-Calculate Budget Breakdown
              </button>

              <div className="border-t pt-4">
                <h3 className="text-lg font-medium text-gray-900 mb-4">Cost Breakdown</h3>

                {/* Venue Cost */}
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Venue Cost (₹)
                  </label>
                  <input
                    type="number"
                    name="venueCost"
                    value={budgetData.venueCost}
                    onChange={handleInputChange}
                    placeholder="Venue rental cost"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Food Cost */}
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Food Cost (₹)
                  </label>
                  <input
                    type="number"
                    name="foodCost"
                    value={budgetData.foodCost}
                    onChange={handleInputChange}
                    placeholder="Catering cost"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Decoration Cost */}
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Decoration Cost (₹)
                  </label>
                  <input
                    type="number"
                    name="decorationCost"
                    value={budgetData.decorationCost}
                    onChange={handleInputChange}
                    placeholder="Decorations and flowers"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Entertainment Cost */}
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Entertainment Cost (₹)
                  </label>
                  <input
                    type="number"
                    name="entertainmentCost"
                    value={budgetData.entertainmentCost}
                    onChange={handleInputChange}
                    placeholder="Music, DJ, performers"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>

                {/* Miscellaneous Cost */}
                <div className="mb-3">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Miscellaneous Cost (₹)
                  </label>
                  <input
                    type="number"
                    name="miscellaneousCost"
                    value={budgetData.miscellaneousCost}
                    onChange={handleInputChange}
                    placeholder="Invitations, transportation, etc."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Results and Charts */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Budget Summary */}
            {calculations && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <FaRupeeSign className="mr-2 text-green-600" />
                  Budget Summary
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-600">Total Allocated</p>
                    <p className="text-2xl font-bold text-gray-900">₹{calculations.total.toLocaleString()}</p>
                  </div>
                  <div className={`text-center p-4 rounded-lg ${calculations.remaining >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
                    <p className="text-sm text-gray-600">Remaining</p>
                    <p className={`text-2xl font-bold ${calculations.remaining >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      ₹{Math.abs(calculations.remaining).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Pie Chart */}
            {calculations && calculations.breakdown.length > 0 && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                  <FaChartPie className="mr-2 text-purple-600" />
                  Budget Distribution
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={calculations.breakdown}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {calculations.breakdown.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => `₹${value.toLocaleString()}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            )}

            {/* AI Recommendations */}
            {aiRecommendations.length > 0 && (
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Recommendations</h3>
                <div className="space-y-3">
                  {aiRecommendations.map((rec, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-purple-600 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                      <p className="text-sm text-gray-700">{rec}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Download PDF Button */}
            {calculations && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                onClick={generatePDF}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-6 rounded-lg hover:from-purple-700 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 flex items-center justify-center font-semibold transition-all duration-200"
              >
                <FaFilePdf className="mr-2 text-lg" />
                Download Budget Report (PDF)
              </motion.button>
            )}
          </motion.div>
        </div>

        {/* Hidden PDF Content Section */}
        <div
          ref={pdfRef}
          className="hidden"
          style={{
            position: 'absolute',
            left: '-9999px'
          }}
        >
          <div style={{ padding: '40px', backgroundColor: '#ffffff', fontFamily: 'Arial, sans-serif' }}>
            {/* PDF Header */}
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <h1 style={{ fontSize: '28px', color: '#7c3aed', marginBottom: '10px' }}>
                EventAura AI - Budget Report
              </h1>
              <p style={{ fontSize: '14px', color: '#666666' }}>
                Generated on {new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>

            {/* Event Details */}
            <div style={{ marginBottom: '30px', padding: '15px', backgroundColor: '#f3f4f6', borderRadius: '8px' }}>
              <h2 style={{ fontSize: '18px', color: '#1f2937', marginBottom: '15px' }}>Event Details</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div>
                  <p style={{ fontSize: '12px', color: '#666666', marginBottom: '5px' }}>Event Type</p>
                  <p style={{ fontSize: '16px', color: '#1f2937', fontWeight: 'bold', textTransform: 'capitalize' }}>
                    {budgetData.eventType}
                  </p>
                </div>
                <div>
                  <p style={{ fontSize: '12px', color: '#666666', marginBottom: '5px' }}>Number of Guests</p>
                  <p style={{ fontSize: '16px', color: '#1f2937', fontWeight: 'bold' }}>
                    {budgetData.guestCount || 'N/A'}
                  </p>
                </div>
              </div>
            </div>

            {/* Budget Summary */}
            {calculations && (
              <>
                <div style={{ marginBottom: '30px', padding: '15px', backgroundColor: '#f0fdf4', borderRadius: '8px', border: '2px solid #16a34a' }}>
                  <h2 style={{ fontSize: '18px', color: '#1f2937', marginBottom: '15px' }}>Budget Summary</h2>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                    <div>
                      <p style={{ fontSize: '12px', color: '#666666', marginBottom: '5px' }}>Total Budget Allocated</p>
                      <p style={{ fontSize: '22px', color: '#16a34a', fontWeight: 'bold' }}>
                        ₹{calculations.total.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p style={{ fontSize: '12px', color: '#666666', marginBottom: '5px' }}>Remaining Budget</p>
                      <p style={{
                        fontSize: '22px',
                        color: calculations.remaining >= 0 ? '#16a34a' : '#dc2626',
                        fontWeight: 'bold'
                      }}>
                        ₹{Math.abs(calculations.remaining).toLocaleString()}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Cost Breakdown */}
                <div style={{ marginBottom: '30px' }}>
                  <h2 style={{ fontSize: '18px', color: '#1f2937', marginBottom: '15px' }}>Cost Breakdown</h2>
                  <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
                    <thead>
                      <tr style={{ backgroundColor: '#7c3aed', color: '#ffffff' }}>
                        <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: 'bold' }}>Category</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: 'bold' }}>Amount</th>
                        <th style={{ padding: '12px', textAlign: 'left', fontSize: '14px', fontWeight: 'bold' }}>Percentage</th>
                      </tr>
                    </thead>
                    <tbody>
                      {calculations.breakdown.map((item, index) => (
                        <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#f9fafb' : '#ffffff', borderBottom: '1px solid #e5e7eb' }}>
                          <td style={{ padding: '12px', fontSize: '14px', color: '#1f2937' }}>{item.name}</td>
                          <td style={{ padding: '12px', fontSize: '14px', color: '#1f2937', fontWeight: 'bold' }}>₹{item.value.toLocaleString()}</td>
                          <td style={{ padding: '12px', fontSize: '14px', color: '#1f2937' }}>
                            {((item.value / calculations.total) * 100).toFixed(1)}%
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* AI Recommendations in PDF */}
                {aiRecommendations.length > 0 && (
                  <div style={{ marginBottom: '30px', padding: '15px', backgroundColor: '#f3e8ff', borderRadius: '8px', border: '2px solid #7c3aed' }}>
                    <h2 style={{ fontSize: '18px', color: '#1f2937', marginBottom: '15px' }}>AI Recommendations</h2>
                    <ul style={{ marginLeft: '20px' }}>
                      {aiRecommendations.map((rec, index) => (
                        <li key={index} style={{ fontSize: '13px', color: '#374151', marginBottom: '10px', lineHeight: '1.6' }}>
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Footer */}
                <div style={{ borderTop: '2px solid #e5e7eb', paddingTop: '20px', textAlign: 'center' }}>
                  <p style={{ fontSize: '12px', color: '#666666' }}>
                    This budget report was generated by EventAura AI | www.eventaura.com
                  </p>
                  <p style={{ fontSize: '11px', color: '#999999', marginTop: '10px' }}>
                    Please review and adjust costs based on your specific requirements and local market rates.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BudgetCalculator;