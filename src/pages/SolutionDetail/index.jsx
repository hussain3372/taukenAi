import React from 'react'
import SolutionDetail from '../../components/solution-detail/SolutionDetail'
import ReviewSection from '../../components/solution-detail/ReviewsSection'
import Details from '../../components/solution-detail/Details'

const Solution = () => {
  return (
    <div>
        <SolutionDetail />
        {/* <Details/> */}
        <ReviewSection/>
    </div>
  )
}

export default Solution