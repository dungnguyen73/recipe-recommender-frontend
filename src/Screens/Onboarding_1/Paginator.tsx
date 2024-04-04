import { Text, StyleSheet, View } from 'react-native'
import React, { Component } from 'react'

// const drawPaginator = () => {
//     Slides.forEach(
//         (item) => {
//             <View style={styles.paginator}></View>
//         }
//     )
// }

export type Paginator_props = {
    PageOrder: number;
}

export const Paginator = ({PageOrder} : Paginator_props) => {
    let PageNum = 3;
    let pages = [];
    for (let i = 0; i < PageNum; i++) {
        if (i == PageOrder) {
            pages.push(<View style={[styles.paginator, {backgroundColor: "#4E785C"}]} key={i.toString()}></View>)
        }
        else {pages.push(<View style={styles.paginator} key={i.toString()}></View>)}
    }

    return (
        <View style={styles.container_view}>
            {pages}
        </View>
    )
}

const styles = StyleSheet.create({
    container_view: {
        flexDirection: "row", 
        justifyContent: "center", 
        alignItems: "flex-end",
        marginTop: 18,
        marginBottom: 7,
    },
    paginator: {
        height: 10,
        width: 10,
        borderRadius: 5,
        marginHorizontal: 10,
        backgroundColor: "#D9D9D9",
    }
})