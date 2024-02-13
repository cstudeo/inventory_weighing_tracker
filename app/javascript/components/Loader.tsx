import React from 'react'
import LoadingOverlay from 'react-loading-overlay'
import BounceLoader from 'react-spinners/BounceLoader'

interface MyLoaderProps {
  active: boolean
}

const MyLoader: React.FC<MyLoaderProps> = ({ active }) => {
  return (
    <>
      {active &&
        <LoadingOverlay
          active={active}
          spinner={<BounceLoader />} 
        />
      }
    </>
  )
}

export default MyLoader
