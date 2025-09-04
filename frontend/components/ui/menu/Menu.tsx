import Entypo from '@expo/vector-icons/Entypo'
import {
  Children,
  cloneElement,
  isValidElement,
  ReactElement,
  ReactNode,
  useState,
} from 'react'
import { StyleSheet, TouchableOpacity } from 'react-native'
import Display from './Display'

interface MenuProps {
  children: ReactNode
}

type ClickableProps = {
  onClick?: (...args: any[]) => void
}

function Menu({ children }: MenuProps) {
  const [visible, setVisible] = useState(false)

  function switchMenu() {
    setVisible(!visible)
  }

  const wrappedChildren = Children.map(children, (child) => {
    if (!isValidElement<ClickableProps>(child)) return child

    const element = child as ReactElement<ClickableProps>
    const originalOnClick = child.props.onClick

    return cloneElement(element, {
      onClick: (...args: any[]) => {
        setVisible(false)
        originalOnClick?.(...args)
      },
    })
  })

  return (
    <>
      <TouchableOpacity style={styles.button} onPress={switchMenu}>
        <Entypo name="dots-three-vertical" size={20} color="white" />
      </TouchableOpacity>
      <Display value={visible}>
        <TouchableOpacity onPress={() => setVisible(false)} style={styles.menu}>
          {wrappedChildren}
        </TouchableOpacity>
      </Display>
    </>
  )
}

export default Menu

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    padding: 15,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
  menu: {
    position: 'absolute',
    top: 55,
    backgroundColor: '#fff',
    borderRadius: 8,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    width: 120,
    zIndex: 100,
  },
  menuItem: {
    padding: 15,
  },
})
